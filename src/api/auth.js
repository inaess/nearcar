// src/api/auth.js
import { supabase } from "../supabaseClient";

// Connexion
export const loginUser = async (email, password) => {
    try {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
        });

        if (error) throw error;

        // Récupérer les données utilisateur supplémentaires
        const { data: userProfile } = await supabase
            .from('users')
            .select('*')
            .eq('id', data.user.id)
            .single();

        // Stocker l'utilisateur dans localStorage
        localStorage.setItem('user', JSON.stringify({
            ...data.user,
            profile: userProfile
        }));

        return {
            success: true,
            user: {
                ...data.user,
                profile: userProfile
            },
            session: data.session
        };
    } catch (error) {
        console.error("Erreur de connexion:", error);
        return {
            success: false,
            error: error.message
        };
    }
};

// Inscription
export const registerUser = async (userData) => {
    try {
        // 1. Création du compte avec Supabase Auth
        const { data: authData, error: authError } = await supabase.auth.signUp({
            email: userData.email,
            password: userData.password,
            options: {
                data: {
                    nom: userData.lastName,
                    prenom: userData.firstName,
                    telephone: userData.telephone
                }
            }
        });

        if (authError) throw authError;

        // 2. Création du profil utilisateur
        const { error: profileError } = await supabase
            .from('users')
            .insert({
                id: authData.user.id,
                email: userData.email,
                nom: userData.lastName,
                prenom: userData.firstName,
                telephone: userData.telephone,
                adresse: userData.adresse || '',
                date_naissance: userData.date_naissance || null,
                bio: userData.bio || '',
                photo: userData.photo_url || null,
                role: 'passager',
                is_verified: false,
                rating: 0,
                created_at: new Date().toISOString()
            });

        if (profileError) throw profileError;

        return {
            success: true,
            user: authData.user,
            message: "Inscription réussie. Vérifiez votre email pour confirmer votre compte."
        };
    } catch (error) {
        console.error("Erreur d'inscription:", error);
        return {
            success: false,
            error: error.message
        };
    }
};

// Déconnexion
export const logoutUser = async () => {
    try {
        await supabase.auth.signOut();
        localStorage.removeItem("user");
        return { success: true };
    } catch (error) {
        console.error("Erreur lors de la déconnexion:", error);
        return {
            success: false,
            error: error.message
        };
    }
};

// Vérifier la session active
export const checkSession = async () => {
    try {
        const { data, error } = await supabase.auth.getSession();
        
        if (error) throw error;
        
        if (data.session) {
            // Récupérer les données de profil
            const { data: userProfile } = await supabase
                .from('users')
                .select('*')
                .eq('id', data.session.user.id)
                .single();
            
            return {
                success: true,
                user: {
                    ...data.session.user,
                    profile: userProfile
                },
                session: data.session
            };
        }
        
        return { success: false, user: null };
    } catch (error) {
        console.error("Erreur de vérification de session:", error);
        return { success: false, error: error.message };
    }
};