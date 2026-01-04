import "../styles/Signup.css";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

const Signup = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        firstName: "",
        lastName: "",
        date_naissance: "",
        telephone: "",
        adresse: "",
        bio: "",
        photo: null
    });
    const [passwordStrength, setPasswordStrength] = useState(0);
    const navigate = useNavigate();
    const totalSteps = 3;

    const content = {
        1: { title: "Commençons par l'essentiel", desc: "Créez votre identifiant sécurisé pour accéder à la plateforme." },
        2: { title: "Dites-nous en plus", desc: "Ces informations sont nécessaires pour vérifier votre profil." },
        3: { title: "Votre profil public", desc: "Personnalisez votre profil pour rassurer les autres membres." }
    };

    const handleInputChange = (e) => {
        const { name, value, files } = e.target;
        
        if (name === "photo" && files && files[0]) {
            setFormData(prev => ({
                ...prev,
                [name]: files[0]
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
            
            // Calculer la force du mot de passe
            if (name === "password") {
                calculatePasswordStrength(value);
            }
        }
    };

    const calculatePasswordStrength = (password) => {
        let strength = 0;
        
        // Longueur minimum
        if (password.length >= 8) strength += 25;
        
        // Contient des lettres minuscules et majuscules
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength += 25;
        
        // Contient des chiffres
        if (/\d/.test(password)) strength += 25;
        
        // Contient des caractères spéciaux
        if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength += 25;
        
        setPasswordStrength(strength);
    };

    const getPasswordStrengthColor = () => {
        if (passwordStrength >= 75) return "bg-green-500";
        if (passwordStrength >= 50) return "bg-yellow-500";
        if (passwordStrength >= 25) return "bg-orange-500";
        return "bg-red-500";
    };

    const getPasswordStrengthText = () => {
        if (passwordStrength >= 75) return "Fort";
        if (passwordStrength >= 50) return "Moyen";
        if (passwordStrength >= 25) return "Faible";
        return "Très faible";
    };

    const handleImageUpload = async (file) => {
        if (!file) return null;
        
        try {
            const fileExt = file.name.split('.').pop();
            const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
            const filePath = `profile-photos/${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('avatars')
                .upload(filePath, file);

            if (uploadError) {
                console.error("Erreur lors de l'upload:", uploadError);
                return null;
            }

            const { data: { publicUrl } } = supabase.storage
                .from('avatars')
                .getPublicUrl(filePath);

            return publicUrl;
        } catch (error) {
            console.error("Erreur:", error);
            return null;
        }
    };

    const validateStep = (step) => {
        switch(step) {
            case 1:
                if (!formData.email) {
                    alert("Veuillez entrer votre email");
                    return false;
                }
                if (!formData.password) {
                    alert("Veuillez entrer un mot de passe");
                    return false;
                }
                if (!/\S+@\S+\.\S+/.test(formData.email)) {
                    alert("Veuillez entrer un email valide");
                    return false;
                }
                if (formData.password.length < 8) {
                    alert("Le mot de passe doit contenir au moins 8 caractères");
                    return false;
                }
                return true;
                
            case 2:
                if (!formData.firstName) {
                    alert("Veuillez entrer votre prénom");
                    return false;
                }
                if (!formData.lastName) {
                    alert("Veuillez entrer votre nom");
                    return false;
                }
                if (!formData.telephone) {
                    alert("Veuillez entrer votre numéro de téléphone");
                    return false;
                }
                if (!/^[0-9\s]{10,}$/.test(formData.telephone.replace(/\s/g, ''))) {
                    alert("Veuillez entrer un numéro de téléphone valide (10 chiffres minimum)");
                    return false;
                }
                return true;
                
            default:
                return true;
        }
    };

    const nextStep = async () => {
        if (!validateStep(currentStep)) {
            return;
        }
        
        if (currentStep < totalSteps) {
            setCurrentStep(currentStep + 1);
        } else {
            await handleSignup();
        }
    };

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleSignup = async () => {
        setIsLoading(true);
        
        try {
            // Étape 1: Upload de la photo si elle existe
            let photoUrl = null;
            if (formData.photo) {
                photoUrl = await handleImageUpload(formData.photo);
            }

            // Étape 2: Créer l'utilisateur avec Supabase Auth
            const { data: authData, error: authError } = await supabase.auth.signUp({
                email: formData.email,
                password: formData.password,
                options: {
                    data: {
                        first_name: formData.firstName,
                        last_name: formData.lastName,
                        phone: formData.telephone
                    }
                }
            });

            if (authError) {
                if (authError.message.includes("already registered")) {
                    throw new Error("Cet email est déjà utilisé");
                }
                throw authError;
            }

            if (!authData.user) {
                throw new Error("Erreur lors de la création du compte");
            }

            const userId = authData.user.id;
            
            // Étape 3: Créer le profil dans la table users
            const { error: profileError } = await supabase
                .from('users')
                .insert({
                    id: userId,
                    email: formData.email,
                    nom: formData.lastName,
                    prenom: formData.firstName,
                    telephone: formData.telephone,
                    adresse: formData.adresse || null,
                    date_naissance: formData.date_naissance || null,
                    bio: formData.bio || null,
                    photo: photoUrl,
                    role: 'passager',
                    is_verified: false,
                    rating: 0,
                    created_at: new Date().toISOString()
                });

            if (profileError) {
                // Si erreur de profil, on supprime le compte auth
                await supabase.auth.signOut();
                throw profileError;
            }

            // Étape 4: Redirection avec succès
            alert('Bienvenue sur Nearcar ! Vérifiez votre email pour confirmer votre compte.');
            navigate("/login");
            
        } catch (error) {
            console.error("Erreur d'inscription:", error);
            alert(error.message || "Erreur lors de l'inscription. Veuillez réessayer.");
        } finally {
            setIsLoading(false);
        }
    };

    const skipAction = async () => {
        if (!validateStep(1) || !validateStep(2)) {
            return;
        }
        
        setIsLoading(true);
        try {
            // Créer un compte avec seulement les informations obligatoires
            const { data, error } = await supabase.auth.signUp({
                email: formData.email,
                password: formData.password,
                options: {
                    data: {
                        first_name: formData.firstName,
                        last_name: formData.lastName,
                        phone: formData.telephone
                    }
                }
            });

            if (error) {
                if (error.message.includes("already registered")) {
                    throw new Error("Cet email est déjà utilisé");
                }
                throw error;
            }

            if (!data.user) {
                throw new Error("Erreur lors de la création du compte");
            }

            // Créer le profil minimal
            const { error: profileError } = await supabase
                .from('users')
                .insert({
                    id: data.user.id,
                    email: formData.email,
                    nom: formData.lastName || '',
                    prenom: formData.firstName || '',
                    telephone: formData.telephone || '',
                    role: 'passager',
                    is_verified: false,
                    rating: 0,
                    created_at: new Date().toISOString()
                });

            if (profileError) {
                await supabase.auth.signOut();
                throw profileError;
            }

            alert('Inscription réussie ! Vérifiez votre email pour confirmer votre compte.');
            navigate("/login");
        } catch (error) {
            console.error("Erreur:", error);
            alert(error.message || "Erreur lors de l'inscription");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Left Side: Visual / Branding (Desktop Focus) */}
            <div className="hidden lg:flex lg:w-5/12 relative bg-slate-900 border-r border-slate-200/50 flex-col justify-between overflow-hidden">
                {/* Background Image */}
                <img 
                    src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop" 
                    alt="Road trip" 
                    className="absolute inset-0 w-full h-full object-cover opacity-80 scale-105"
                />
                
                {/* Gradient Overlay - Refined for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                <div className="absolute inset-0 bg-slate-900/10 mix-blend-multiply"></div>

                {/* Logo */}
                <Link to="/" className="relative z-20 px-12 pt-12 flex items-center gap-3">
                    <div className="relative flex items-center justify-center text-white">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-car-front w-8 h-8 stroke-[1.5]">
                            <path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"></path>
                            <path d="M7 14h.01"></path>
                            <path d="M17 14h.01"></path>
                            <rect width="18" height="8" x="3" y="10" rx="2"></rect>
                            <path d="M5 18v2"></path>
                            <path d="M19 18v2"></path>
                        </svg>
                        <div className="absolute -right-1 -top-1 w-2.5 h-2.5 bg-[#6C5CE7] rounded-full border-2 border-slate-900"></div>
                    </div>
                    <span className="text-xl font-semibold tracking-tight text-white">nearcar</span>
                </Link>

                {/* Quote / Testimonial overlay */}
                <div className="relative z-20 px-12 pb-12">
                    <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl shadow-2xl">
                        <div className="flex items-center gap-1 mb-4 text-[#6C5CE7]">
                            {[...Array(5)].map((_, i) => (
                                <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                                </svg>
                            ))}
                        </div>
                        <blockquote className="text-white mb-6">
                            <p className="text-xl font-medium leading-relaxed tracking-tight">"Le covoiturage n'a jamais été aussi simple. Une expérience fluide du début à la fin, je recommande vivement."</p>
                        </blockquote>
                        <div className="flex items-center gap-4">
                            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces" alt="Avatar" className="w-10 h-10 rounded-full border border-white/20 object-cover" />
                            <div>
                                <div className="text-white text-sm font-semibold tracking-wide">Ben Johnson</div>
                                <div className="text-white/60 text-xs font-medium">Utilisateur vérifié</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side: Multi-step Form */}
            <div className="w-full lg:w-7/12 flex flex-col h-screen overflow-y-auto bg-white">
                {/* Header Actions */}
                <div className="flex justify-between items-center px-6 lg:px-16 py-8 flex-shrink-0">
                    {/* Mobile Logo */}
                    <Link to="/" className="lg:hidden flex items-center gap-2 text-[#6C5CE7]">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 stroke-[1.5]">
                            <path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"></path>
                            <rect width="18" height="8" x="3" y="10" rx="2"></rect>
                            <path d="M5 18v2"></path>
                            <path d="M19 18v2"></path>
                        </svg>
                        <span className="text-lg font-semibold tracking-tight text-slate-900">nearcar</span>
                    </Link>

                    {/* Top Right Action */}
                    <div className="ml-auto text-sm font-medium text-slate-500">
                        Déjà membre ? <Link to="/login" className="text-[#6C5CE7] hover:text-[#5a4bd1] transition-colors ml-1">Se connecter</Link>
                    </div>
                </div>

                {/* Main Content Centered */}
                <div className="flex-1 flex flex-col justify-center px-6 lg:px-0 w-full max-w-lg mx-auto pb-12">
                    {/* Progress Steps */}
                    <div className="flex gap-2 mb-10">
                        {[1, 2, 3].map((step) => (
                            <div key={step} className={`h-1 flex-1 rounded-full transition-all duration-500 ${step <= currentStep ? 'bg-[#6C5CE7]' : 'bg-slate-100'}`}></div>
                        ))}
                    </div>

                    {/* Header Text */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-semibold text-slate-900 tracking-tight mb-2">{content[currentStep].title}</h1>
                        <p className="text-slate-500 text-sm">{content[currentStep].desc}</p>
                    </div>

                    {/* Form Container */}
                    <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); nextStep(); }}>
                        {/* STEP 1: Account Info */}
                        {currentStep === 1 && (
                            <div className="space-y-5 fade-in">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-700 ml-0.5 uppercase tracking-wide">Adresse email *</label>
                                    <input 
                                        type="email" 
                                        name="email" 
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="nom@exemple.com" 
                                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/10 focus:border-[#6C5CE7] transition-all text-sm shadow-sm hover:border-slate-300" 
                                        required
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-700 ml-0.5 uppercase tracking-wide">Mot de passe *</label>
                                    <input 
                                        type="password" 
                                        name="password" 
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        placeholder="••••••••••••" 
                                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/10 focus:border-[#6C5CE7] transition-all text-sm shadow-sm hover:border-slate-300" 
                                        required
                                        minLength="8"
                                    />
                                    <div className="flex items-center gap-2 mt-1.5">
                                        <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                                            <div 
                                                className={`h-full rounded-full transition-all duration-300 ${getPasswordStrengthColor()}`}
                                                style={{ width: `${passwordStrength}%` }}
                                            ></div>
                                        </div>
                                        <span className={`text-[10px] font-medium shrink-0 ${
                                            passwordStrength >= 75 ? 'text-green-600' :
                                            passwordStrength >= 50 ? 'text-yellow-600' :
                                            passwordStrength >= 25 ? 'text-orange-600' : 'text-red-600'
                                        }`}>
                                            {getPasswordStrengthText()}
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-400 mt-1">
                                        Minimum 8 caractères avec majuscules, minuscules, chiffres et caractères spéciaux
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* STEP 2: Personal Info */}
                        {currentStep === 2 && (
                            <div className="space-y-5 fade-in">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-slate-700 ml-0.5 uppercase tracking-wide">Prénom *</label>
                                        <input 
                                            type="text" 
                                            name="firstName" 
                                            value={formData.firstName}
                                            onChange={handleInputChange}
                                            placeholder="Jean" 
                                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/10 focus:border-[#6C5CE7] transition-all text-sm shadow-sm hover:border-slate-300" 
                                            required
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-slate-700 ml-0.5 uppercase tracking-wide">Nom *</label>
                                        <input 
                                            type="text" 
                                            name="lastName" 
                                            value={formData.lastName}
                                            onChange={handleInputChange}
                                            placeholder="Dupont" 
                                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/10 focus:border-[#6C5CE7] transition-all text-sm shadow-sm hover:border-slate-300" 
                                            required
                                        />
                                    </div>
                                </div>
                                
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-700 ml-0.5 uppercase tracking-wide">Date de naissance</label>
                                    <input 
                                        type="date" 
                                        name="date_naissance" 
                                        value={formData.date_naissance}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/10 focus:border-[#6C5CE7] transition-all text-sm shadow-sm hover:border-slate-300 text-slate-500" 
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-700 ml-0.5 uppercase tracking-wide">Téléphone *</label>
                                    <div className="relative group">
                                        <span className="absolute left-4 top-3 text-slate-400 text-sm font-medium group-focus-within:text-[#6C5CE7] transition-colors">+33</span>
                                        <input 
                                            type="tel" 
                                            name="telephone" 
                                            value={formData.telephone}
                                            onChange={handleInputChange}
                                            placeholder="6 12 34 56 78" 
                                            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/10 focus:border-[#6C5CE7] transition-all text-sm shadow-sm hover:border-slate-300" 
                                            required
                                        />
                                    </div>
                                    <p className="text-xs text-slate-400 mt-1">
                                        Format: 10 chiffres (ex: 612345678)
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* STEP 3: Profile Details */}
                        {currentStep === 3 && (
                            <div className="space-y-5 fade-in">
                                <div className="p-5 border border-slate-200 border-dashed rounded-xl bg-slate-50/50 flex items-center gap-5 hover:bg-slate-50 transition-colors cursor-pointer"
                                     onClick={() => document.getElementById('photo-input').click()}>
                                    <div className="relative w-14 h-14 shrink-0 rounded-full bg-white shadow-sm overflow-hidden flex items-center justify-center border border-slate-200 text-slate-400">
                                        {formData.photo ? (
                                            <img 
                                                src={URL.createObjectURL(formData.photo)} 
                                                alt="Preview" 
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 stroke-[1.5]">
                                                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                                                <circle cx="12" cy="7" r="4"></circle>
                                            </svg>
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-sm font-medium text-slate-900">Photo de profil</h4>
                                        <div className="flex items-center gap-3 mt-2">
                                            <label className="cursor-pointer text-xs font-semibold text-[#6C5CE7] hover:text-[#5a4bd1] transition-colors">
                                                {formData.photo ? "Changer l'image" : "Télécharger une image"}
                                            </label>
                                            <span className="text-xs text-slate-400">JPG ou PNG, max 2MB</span>
                                        </div>
                                    </div>
                                    <input 
                                        id="photo-input"
                                        type="file" 
                                        name="photo" 
                                        accept="image/*" 
                                        onChange={handleInputChange}
                                        className="hidden" 
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-700 ml-0.5 uppercase tracking-wide">Adresse postale</label>
                                    <input 
                                        type="text" 
                                        name="adresse" 
                                        value={formData.adresse}
                                        onChange={handleInputChange}
                                        placeholder="12 rue du Port, La Rochelle" 
                                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/10 focus:border-[#6C5CE7] transition-all text-sm shadow-sm hover:border-slate-300" 
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-700 ml-0.5 uppercase tracking-wide">Bio</label>
                                    <textarea 
                                        name="bio" 
                                        rows="3" 
                                        value={formData.bio}
                                        onChange={handleInputChange}
                                        placeholder="Bonjour, je m'appelle..." 
                                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/10 focus:border-[#6C5CE7] transition-all text-sm shadow-sm hover:border-slate-300 resize-none"
                                        maxLength="500"
                                    ></textarea>
                                    <p className="text-xs text-slate-400 mt-1 text-right">
                                        {formData.bio.length}/500 caractères
                                    </p>
                                </div>
                            </div>
                        )}
                    </form>

                    {/* Navigation Buttons */}
                    <div className="mt-10 flex items-center justify-between pt-6 border-t border-slate-100">
                        <button 
                            type="button" 
                            onClick={prevStep}
                            className={`${currentStep === 1 ? 'invisible' : 'visible'} text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors px-2 py-1`}
                            disabled={isLoading}
                        >
                            Retour
                        </button>
                        <div className="flex items-center gap-4">
                            {currentStep === totalSteps && (
                                <button 
                                    type="button" 
                                    onClick={skipAction}
                                    disabled={isLoading}
                                    className="text-sm font-medium text-slate-500 hover:text-[#6C5CE7] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Passer
                                </button>
                            )}
                            <button 
                                type="button" 
                                onClick={nextStep}
                                disabled={isLoading}
                                className={`px-6 py-2.5 text-white text-sm font-medium rounded-lg transition-all shadow-md flex items-center gap-2 transform active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed ${
                                    currentStep === totalSteps 
                                    ? 'bg-slate-900 hover:bg-slate-800 shadow-slate-900/20' 
                                    : 'bg-[#6C5CE7] hover:bg-[#5a4bd1] shadow-[#6C5CE7]/20'
                                }`}
                            >
                                {isLoading ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        <span>Inscription en cours...</span>
                                    </>
                                ) : (
                                    <>
                                        {currentStep === totalSteps ? "S'inscrire" : "Continuer"}
                                        {currentStep < totalSteps && (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right stroke-[2]">
                                                <path d="M5 12h14"></path>
                                                <path d="m12 5 7 7-7 7"></path>
                                            </svg>
                                        )}
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                    
                    {/* Terms and Conditions */}
                    <div className="mt-8 pt-6 border-t border-slate-100">
                        <p className="text-xs text-slate-400 text-center">
                            En vous inscrivant, vous acceptez nos{" "}
                            <a href="#" className="text-[#6C5CE7] hover:underline">Conditions d'utilisation</a>
                            {" "}et notre{" "}
                            <a href="#" className="text-[#6C5CE7] hover:underline">Politique de confidentialité</a>
                        </p>
                    </div>
                </div>
                
                {/* Footer Links */}
                <div className="px-6 lg:px-16 py-6 border-t border-slate-50 flex justify-between items-center text-[11px] text-slate-400 flex-shrink-0">
                    <span>© 2024 Nearcar Inc.</span>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-slate-600 transition-colors">Confidentialité</a>
                        <a href="#" className="hover:text-slate-600 transition-colors">Conditions</a>
                        <a href="#" className="hover:text-slate-600 transition-colors">Aide</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;