import "../styles/Login.css";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../api/auth";

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError(""); // Clear error on change
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        try {
            // Validate form
            if (!formData.email || !formData.password) {
                setError("Veuillez remplir tous les champs");
                setIsLoading(false);
                return;
            }

            // Call Supabase login API
            const result = await loginUser(formData.email, formData.password);
            
            if (result.success) {
                // Login successful
                console.log("Connexion réussie:", result.user);
                
                // Redirect based on user role or to dashboard
                navigate("/dashbord");
            } else {
                setError(result.error || "Email ou mot de passe incorrect");
            }
        } catch (err) {
            setError("Une erreur est survenue. Veuillez réessayer.");
            console.error("Erreur de connexion:", err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Left Side: Visual / Branding */}
            <div className="hidden lg:flex lg:w-5/12 relative bg-slate-900 border-r border-slate-200/50 flex-col justify-between overflow-hidden">
                {/* Background Image */}
                <img 
                    src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop" 
                    alt="Travel" 
                    className="absolute inset-0 w-full h-full object-cover opacity-70 scale-105"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                <div className="absolute inset-0 bg-slate-900/20 mix-blend-multiply"></div>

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

                {/* Quote */}
                <div className="relative z-20 px-12 pb-12">
                    <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl shadow-2xl">
                        <blockquote className="text-white mb-6">
                            <p className="text-xl font-medium leading-relaxed tracking-tight">"Une communauté de confiance qui change la façon dont nous voyageons au quotidien."</p>
                        </blockquote>
                        <div className="flex items-center gap-4">
                            <div className="flex -space-x-3 rtl:space-x-reverse">
                                <img className="w-10 h-10 border-2 border-slate-800 rounded-full object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&h=64" alt="" />
                                <img className="w-10 h-10 border-2 border-slate-800 rounded-full object-cover" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=64&h=64" alt="" />
                                <img className="w-10 h-10 border-2 border-slate-800 rounded-full object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=64&h=64" alt="" />
                            </div>
                            <div>
                                <div className="text-white text-sm font-semibold tracking-wide">Rejoignez-nous</div>
                                <div className="text-white/60 text-xs font-medium">+12k membres actifs</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side: Login Form */}
            <div className="w-full lg:w-7/12 flex flex-col h-screen overflow-y-auto bg-white">
                {/* Header Actions */}
                <div className="flex justify-between items-center px-6 lg:px-16 py-8 flex-shrink-0">
                    {/* Mobile Logo */}
                    <Link to="/" className="lg:hidden flex items-center gap-2 text-[#6C5CE7]">
                        <svg xmlns="http://www.w3.org2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 stroke-[1.5]">
                            <path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"></path>
                            <rect width="18" height="8" x="3" y="10" rx="2"></rect>
                            <path d="M5 18v2"></path>
                            <path d="M19 18v2"></path>
                        </svg>
                        <span className="text-lg font-semibold tracking-tight text-slate-900">nearcar</span>
                    </Link>

                    {/* Top Right Action */}
                    <div className="ml-auto text-sm font-medium text-slate-500">
                        Pas encore de compte ? <Link to="/signup" className="text-[#6C5CE7] hover:text-[#5a4bd1] transition-colors ml-1">S'inscrire</Link>
                    </div>
                </div>

                {/* Main Content Centered */}
                <div className="flex-1 flex flex-col justify-center px-6 lg:px-0 w-full max-w-lg mx-auto pb-12 fade-in">
                    {/* Header Text */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-semibold text-slate-900 tracking-tight mb-2">Ravi de vous revoir</h1>
                        <p className="text-slate-500 text-sm">Entrez vos identifiants pour accéder à votre espace.</p>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                            <div className="flex items-center gap-2 text-red-600 text-sm font-medium">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <line x1="12" y1="8" x2="12" y2="12"></line>
                                    <line x1="12" y1="16" x2="12.01" y2="16"></line>
                                </svg>
                                {error}
                            </div>
                        </div>
                    )}

                    {/* Social Login */}
                    <div className="grid grid-cols-2 gap-3 mb-6">
                        <button type="button" className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-slate-700 text-sm font-medium hover:bg-slate-50 hover:border-slate-300 transition-all focus:outline-none focus:ring-2 focus:ring-slate-100">
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                            </svg>
                            Google
                        </button>
                        <button type="button" className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-slate-700 text-sm font-medium hover:bg-slate-50 hover:border-slate-300 transition-all focus:outline-none focus:ring-2 focus:ring-slate-100">
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.74s2.57-.9 4.35-.6c1.58.27 2.6.9 3.32 2.22-3.11 1.83-2.53 5.75.54 7.11-.6 1.34-1.41 2.58-2.29 3.5zm-2.9-15.06c.6-1.57 2.45-2.32 2.06.06-.03 2.15-2.69 2.14-2.06-.06z"/>
                            </svg>
                            Apple
                        </button>
                    </div>

                    <div className="relative flex py-2 items-center mb-6">
                        <div className="flex-grow border-t border-slate-100"></div>
                        <span className="flex-shrink-0 mx-4 text-xs font-medium text-slate-400 uppercase">Ou continuer avec</span>
                        <div className="flex-grow border-t border-slate-100"></div>
                    </div>

                    {/* Login Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-700 ml-0.5 uppercase tracking-wide">Adresse email</label>
                            <input 
                                type="email" 
                                name="email" 
                                placeholder="nom@exemple.com" 
                                value={formData.email}
                                onChange={handleChange}
                                disabled={isLoading}
                                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/10 focus:border-[#6C5CE7] transition-all text-sm shadow-sm hover:border-slate-300" 
                            />
                        </div>

                        <div className="space-y-1.5">
                            <div className="flex items-center justify-between">
                                <label className="text-xs font-semibold text-slate-700 ml-0.5 uppercase tracking-wide">Mot de passe</label>
                                <a href="#" className="text-xs font-medium text-[#6C5CE7] hover:text-[#5a4bd1] transition-colors">Oublié ?</a>
                            </div>
                            <div className="relative group">
                                <input 
                                    type={showPassword ? "text" : "password"} 
                                    name="password" 
                                    placeholder="••••••••••••" 
                                    value={formData.password}
                                    onChange={handleChange}
                                    disabled={isLoading}
                                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]/10 focus:border-[#6C5CE7] transition-all text-sm shadow-sm hover:border-slate-300 pr-10" 
                                />
                                <button 
                                    type="button" 
                                    onClick={() => setShowPassword(!showPassword)}
                                    disabled={isLoading}
                                    className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 transition-colors"
                                >
                                    {showPassword ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-eye-off stroke-[1.5]">
                                            <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"></path>
                                            <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"></path>
                                            <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"></path>
                                            <path d="m2 2 20 20"></path>
                                        </svg>
                                    ) : (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-eye stroke-[1.5]">
                                            <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path>
                                            <circle cx="12" cy="12" r="3"></circle>
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center justify-between pt-1">
                            <div className="flex items-center gap-2">
                                <input 
                                    type="checkbox" 
                                    id="remember" 
                                    disabled={isLoading}
                                    className="custom-checkbox appearance-none w-4 h-4 border border-slate-300 rounded bg-white checked:bg-[#6C5CE7] checked:border-[#6C5CE7] focus:outline-none transition-colors cursor-pointer bg-center bg-no-repeat" 
                                />
                                <label htmlFor="remember" className="text-xs font-medium text-slate-500 select-none cursor-pointer">Se souvenir de moi</label>
                            </div>
                        </div>

                        <button 
                            type="submit" 
                            disabled={isLoading}
                            className="w-full px-6 py-3 bg-[#6C5CE7] hover:bg-[#5a4bd1] text-white text-sm font-medium rounded-lg transition-all shadow-md shadow-[#6C5CE7]/20 flex items-center justify-center gap-2 transform active:scale-[0.98] mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            ) : (
                                <>
                                    Se connecter
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right stroke-[2]">
                                        <path d="M5 12h14"></path>
                                        <path d="m12 5 7 7-7 7"></path>
                                    </svg>
                                </>
                            )}
                        </button>
                    </form>
                </div>
                
                {/* Footer Links */}
                <div className="px-6 lg:px-16 py-6 border-t border-slate-50 flex justify-between items-center text-[11px] text-slate-400 flex-shrink-0">
                    <span>© 2024 Nearcar Inc.</span>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-slate-600 transition-colors">Aide</a>
                        <a href="#" className="hover:text-slate-600 transition-colors">Conditions</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;