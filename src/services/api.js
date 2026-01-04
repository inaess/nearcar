// src/services/api.js
import { supabase } from "../supabaseClient";

// Fonction d'aide pour gérer les erreurs
const handleError = (error, context = '') => {
    console.error(`Erreur ${context}:`, error);
    return {
        success: false,
        error: error.message || 'Une erreur est survenue'
    };
};

// Fonction d'aide pour les réponses réussies
const handleSuccess = (data, message = '') => ({
    success: true,
    data,
    message
});

// API Service
export const apiService = {
    // Auth
    async register(userData) {
        try {
            const { data, error } = await supabase.auth.signUp({
                email: userData.email,
                password: userData.password,
                options: {
                    data: {
                        nom: userData.lastName,
                        prenom: userData.firstName,
                        telephone: userData.phone
                    }
                }
            });
            
            if (error) throw error;
            
            // Créer le profil utilisateur
            if (data.user) {
                const { error: profileError } = await supabase
                    .from('users')
                    .insert({
                        id: data.user.id,
                        email: userData.email,
                        nom: userData.lastName,
                        prenom: userData.firstName,
                        telephone: userData.phone,
                        adresse: userData.adresse,
                        date_naissance: userData.date_naissance,
                        bio: userData.bio,
                        photo: userData.photo_url,
                        role: 'passager',
                        is_verified: false,
                        rating: 0
                    });
                
                if (profileError) throw profileError;
            }
            
            return handleSuccess(data, 'Inscription réussie');
        } catch (error) {
            return handleError(error, 'inscription');
        }
    },

    async login(email, password) {
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password
            });
            
            if (error) throw error;
            
            // Récupérer le profil utilisateur
            const { data: userProfile, error: profileError } = await supabase
                .from('users')
                .select('*')
                .eq('id', data.user.id)
                .single();
            
            if (profileError) throw profileError;
            
            return handleSuccess({
                user: userProfile,
                session: data.session
            }, 'Connexion réussie');
        } catch (error) {
            return handleError(error, 'connexion');
        }
    },

    async logout() {
        try {
            const { error } = await supabase.auth.signOut();
            if (error) throw error;
            return handleSuccess(null, 'Déconnexion réussie');
        } catch (error) {
            return handleError(error, 'déconnexion');
        }
    },

    // Profil
    async getProfile(userId) {
        try {
            const { data, error } = await supabase
                .from('users')
                .select('*')
                .eq('id', userId)
                .single();
            
            if (error) throw error;
            return handleSuccess(data);
        } catch (error) {
            return handleError(error, 'récupération du profil');
        }
    },

    async updateProfile(userId, updates) {
        try {
            const { data, error } = await supabase
                .from('users')
                .update(updates)
                .eq('id', userId)
                .select()
                .single();
            
            if (error) throw error;
            return handleSuccess(data, 'Profil mis à jour');
        } catch (error) {
            return handleError(error, 'mise à jour du profil');
        }
    },

    async updatePassword(currentPassword, newPassword) {
        try {
            const { error } = await supabase.auth.updateUser({
                password: newPassword
            });
            
            if (error) throw error;
            return handleSuccess(null, 'Mot de passe mis à jour');
        } catch (error) {
            return handleError(error, 'mise à jour du mot de passe');
        }
    },

    // Trajets
    async searchTrajets(filters = {}) {
        try {
            let query = supabase
                .from('trajets')
                .select(`
                    *,
                    users:conducteur_id (nom, prenom, telephone)
                `)
                .gt('seats_left', 0);
            
            if (filters.depart) {
                query = query.ilike('depart', `%${filters.depart}%`);
            }
            
            if (filters.destination) {
                query = query.ilike('destination', `%${filters.destination}%`);
            }
            
            if (filters.date) {
                query = query.gte('date_heure', `${filters.date} 00:00:00`)
                          .lt('date_heure', `${filters.date} 23:59:59`);
            }
            
            query = query.order('date_heure', { ascending: true });
            
            const { data, error } = await query;
            
            if (error) throw error;
            
            const formattedData = data.map(trajet => ({
                id_trajet: trajet.id,
                depart: trajet.depart,
                destination: trajet.destination,
                date: trajet.date_heure.split('T')[0],
                heure: trajet.date_heure.split('T')[1].slice(0, 5),
                prix: trajet.prix,
                place_dispo: trajet.seats_left,
                prenom: trajet.users?.prenom || '',
                nom: trajet.users?.nom || '',
                telephone: trajet.users?.telephone || ''
            }));
            
            return handleSuccess(formattedData);
        } catch (error) {
            return handleError(error, 'recherche de trajets');
        }
    },

    async addTrajet(trajetData) {
        try {
            const { data, error } = await supabase
                .from('trajets')
                .insert({
                    id_conducteur: trajetData.id_conducteur,
                    depart: trajetData.depart,
                    destination: trajetData.destination,
                    date_heure: `${trajetData.date} ${trajetData.heure}:00`,
                    prix: trajetData.prix,
                    seats_total: trajetData.places,
                    seats_left: trajetData.places,
                    commentaire: trajetData.commentaire,
                    statut: 'en_cours'
                })
                .select()
                .single();
            
            if (error) throw error;
            return handleSuccess(data, 'Trajet ajouté avec succès');
        } catch (error) {
            return handleError(error, 'ajout de trajet');
        }
    },

    // Réservations
    async makeReservation(reservationData) {
        try {
            // 1. Vérifier le trajet
            const { data: trajet, error: trajetError } = await supabase
                .from('trajets')
                .select('*')
                .eq('id', reservationData.id_trajet)
                .single();
            
            if (trajetError) throw trajetError;
            
            if (trajet.seats_left < reservationData.nb_places) {
                throw new Error('Nombre de places insuffisant');
            }
            
            // 2. Créer la réservation
            const { data: reservation, error: reservationError } = await supabase
                .from('reservations')
                .insert({
                    id_trajet: reservationData.id_trajet,
                    id_passager: reservationData.id_passager,
                    nb_places: reservationData.nb_places,
                    prix_total: trajet.prix * reservationData.nb_places,
                    status: 'requested'
                })
                .select()
                .single();
            
            if (reservationError) {
                // Si erreur de duplication, vérifier s'il y a une réservation annulée
                if (reservationError.code === '23505') {
                    const { data: cancelledRes } = await supabase
                        .from('reservations')
                        .update({
                            nb_places: reservationData.nb_places,
                            prix_total: trajet.prix * reservationData.nb_places,
                            status: 'requested',
                            updated_at: new Date().toISOString()
                        })
                        .eq('id_trajet', reservationData.id_trajet)
                        .eq('id_passager', reservationData.id_passager)
                        .eq('status', 'cancelled')
                        .select()
                        .single();
                    
                    return handleSuccess(cancelledRes, 'Réservation réactivée');
                }
                throw reservationError;
            }
            
            // 3. Mettre à jour les places disponibles
            const { error: updateError } = await supabase
                .from('trajets')
                .update({
                    seats_left: trajet.seats_left - reservationData.nb_places
                })
                .eq('id', reservationData.id_trajet);
            
            if (updateError) throw updateError;
            
            return handleSuccess(reservation, 'Réservation effectuée');
        } catch (error) {
            return handleError(error, 'réservation');
        }
    },

    async cancelReservation(reservationId, userId) {
        try {
            // Récupérer la réservation
            const { data: reservation, error: reservationError } = await supabase
                .from('reservations')
                .select(`
                    *,
                    trajets (seats_left)
                `)
                .eq('id', reservationId)
                .eq('id_passager', userId)
                .single();
            
            if (reservationError) throw reservationError;
            
            // Annuler la réservation
            const { error: cancelError } = await supabase
                .from('reservations')
                .update({
                    status: 'cancelled',
                    updated_at: new Date().toISOString()
                })
                .eq('id', reservationId);
            
            if (cancelError) throw cancelError;
            
            // Restaurer les places
            const { error: updateError } = await supabase
                .from('trajets')
                .update({
                    seats_left: reservation.trajets.seats_left + reservation.nb_places
                })
                .eq('id', reservation.id_trajet);
            
            if (updateError) throw updateError;
            
            return handleSuccess(null, 'Réservation annulée');
        } catch (error) {
            return handleError(error, 'annulation');
        }
    },

    // Voitures
    async addCar(carData) {
        try {
            const { data, error } = await supabase
                .from('voitures')
                .insert({
                    id_proprietaire: carData.id_proprietaire,
                    marque: carData.marque,
                    modele: carData.modele,
                    annee: carData.annee,
                    couleur: carData.couleur,
                    places_disponibles: carData.places_disponibles,
                    type_carburant: carData.type_carburant,
                    immatriculation: carData.immatriculation,
                    photo_voiture: carData.photo_voiture,
                    conforts: carData.conforts
                })
                .select()
                .single();
            
            if (error) throw error;
            
            // Mettre à jour le rôle de l'utilisateur
            await supabase
                .from('users')
                .update({ role: 'conducteur' })
                .eq('id', carData.id_proprietaire)
                .eq('role', 'passager');
            
            return handleSuccess(data, 'Voiture ajoutée');
        } catch (error) {
            return handleError(error, 'ajout de voiture');
        }
    },

    // Avis
    async addReview(reviewData) {
        try {
            const { data, error } = await supabase
                .from('avis')
                .insert({
                    id_auteur: reviewData.id_auteur,
                    id_destinataire: reviewData.id_destinataire,
                    id_trajet: reviewData.id_trajet,
                    note: reviewData.note,
                    commentaire: reviewData.commentaire,
                    type_avis: reviewData.type_avis
                })
                .select()
                .single();
            
            if (error) throw error;
            
            // Mettre à jour la note moyenne
            await this.updateUserRating(reviewData.id_destinataire);
            
            return handleSuccess(data, 'Avis ajouté');
        } catch (error) {
            return handleError(error, 'ajout d\'avis');
        }
    },

    async updateUserRating(userId) {
        try {
            const { data, error } = await supabase.rpc('calculate_user_rating', {
                user_id: userId
            });
            
            if (error) throw error;
            
            return handleSuccess(data);
        } catch (error) {
            return handleError(error, 'mise à jour de la note');
        }
    },

    // Upload d'images
    async uploadImage(file, folder = 'uploads') {
        try {
            const fileExt = file.name.split('.').pop();
            const fileName = `${folder}/${Date.now()}_${Math.random().toString(36).substring(2)}.${fileExt}`;
            
            const { error: uploadError } = await supabase.storage
                .from('images')
                .upload(fileName, file);
            
            if (uploadError) throw uploadError;
            
            const { data: { publicUrl } } = supabase.storage
                .from('images')
                .getPublicUrl(fileName);
            
            return handleSuccess(publicUrl, 'Image uploadée');
        } catch (error) {
            return handleError(error, 'upload d\'image');
        }
    }
};

export default apiService;