import React from "react";
import { Activity, ArrowUp, PiggyBank, Star, Check, CalendarCheck, MessageCircle } from "lucide-react";

const Tableaudebord = () => {
    return (
        <div id="page-dashboard" className="h-full flex flex-col overflow-y-auto bg-[#F8F9FC]">
            <header className="bg-white/90 backdrop-blur-md border-b border-slate-100 px-8 py-5 flex items-center justify-between sticky top-0 z-20">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">Tableau de bord</h1>
                <div className="flex items-center gap-3">
                    <span className="text-sm text-slate-500">Dernière mise à jour: Aujourd'hui</span>
                </div>
            </header>

            <div className="p-8 max-w-7xl mx-auto w-full space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-2.5 bg-indigo-50 rounded-lg text-indigo-600">
                                <Activity className="w-5 h-5" />
                            </div>
                            <span className="text-xs font-medium text-emerald-600 flex items-center gap-1">
                                +12% <ArrowUp className="w-3 h-3" />
                            </span>
                        </div>
                        <p className="text-sm font-medium text-slate-500">Trajets ce mois</p>
                        <h3 className="text-2xl font-bold text-slate-900 mt-1">24</h3>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-2.5 bg-emerald-50 rounded-lg text-emerald-600">
                                <PiggyBank className="w-5 h-5" />
                            </div>
                            <span className="text-xs font-medium text-emerald-600 flex items-center gap-1">
                                +8% <ArrowUp className="w-3 h-3" />
                            </span>
                        </div>
                        <p className="text-sm font-medium text-slate-500">Économies réalisées</p>
                        <h3 className="text-2xl font-bold text-slate-900 mt-1">142,50€</h3>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <div className="p-2.5 bg-amber-50 rounded-lg text-amber-600">
                                <Star className="w-5 h-5" />
                            </div>
                            <span className="text-xs font-medium text-slate-400">Sur 120 avis</span>
                        </div>
                        <p className="text-sm font-medium text-slate-500">Note moyenne</p>
                        <h3 className="text-2xl font-bold text-slate-900 mt-1">4.9/5</h3>
                    </div>
                </div>

                {/* Recent Activity */}
                <div>
                    <h2 className="text-lg font-semibold text-slate-900 mb-4">Activité récente</h2>
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                        <div className="divide-y divide-slate-100">
                            <div className="p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 flex-shrink-0">
                                    <Check className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-slate-900">Trajet terminé vers Paris</p>
                                    <p className="text-xs text-slate-500">Il y a 2 heures • Conducteur: Ariyan</p>
                                </div>
                                <span className="text-sm font-bold text-slate-900">-12,50€</span>
                            </div>

                            <div className="p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 flex-shrink-0">
                                    <CalendarCheck className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-slate-900">Réservation confirmée pour Lyon</p>
                                    <p className="text-xs text-slate-500">Demain à 08:30</p>
                                </div>
                            </div>

                            <div className="p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                                <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-500 flex-shrink-0">
                                    <MessageCircle className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-slate-900">Nouveau message de Lucas</p>
                                    <p className="text-xs text-slate-500">À propos du trajet de vendredi</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Tableaudebord;
