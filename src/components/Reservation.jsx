import React from "react";
import { Clock, User } from "lucide-react";

const Reservation = () => {
    return (
        <div id="page-reservations" className="h-full flex flex-col overflow-y-auto bg-[#F8F9FC]">
            <header className="bg-white/90 backdrop-blur-md border-b border-slate-100 px-8 py-5 flex items-center justify-between sticky top-0 z-20">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">Mes Réservations</h1>
                <div className="flex items-center bg-slate-100 p-1 rounded-lg">
                    <span className="px-4 py-1.5 text-xs font-semibold bg-white shadow-sm rounded-md text-slate-900">À venir</span>
                    <span className="px-4 py-1.5 text-xs font-medium text-slate-500 hover:text-slate-900">Passées</span>
                </div>
            </header>

            <div className="p-8 max-w-5xl w-full mx-auto space-y-4">
                {/* Reservation Card 1 */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-6 items-start md:items-center">
                    <div className="flex flex-col items-center bg-slate-50 p-3 rounded-xl min-w-[80px]">
                        <span className="text-xs font-bold text-slate-400 uppercase">OCT</span>
                        <span className="text-2xl font-bold text-slate-900">14</span>
                    </div>
                    <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-700 uppercase tracking-wide">Confirmé</span>
                            <span className="text-sm text-slate-500">Ref: #TRJ-9281</span>
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900">Paris (Gare de Lyon) <span className="text-slate-400 mx-1">→</span> Lyon (Part-Dieu)</h3>
                        <div className="flex items-center gap-4 text-sm text-slate-500">
                            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> 08:30 - 10:30</span>
                            <span className="flex items-center gap-1.5"><User className="w-4 h-4" /> Ariyan J.</span>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-xl font-bold text-slate-900">24,00€</p>
                        <span className="mt-2 text-sm font-medium text-[#6C5CE7] hover:underline">Voir le billet</span>
                    </div>
                </div>

                {/* Reservation Card 2 */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-6 items-start md:items-center opacity-75">
                    <div className="flex flex-col items-center bg-slate-50 p-3 rounded-xl min-w-[80px]">
                        <span className="text-xs font-bold text-slate-400 uppercase">SEP</span>
                        <span className="text-2xl font-bold text-slate-900">28</span>
                    </div>
                    <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 uppercase tracking-wide">Terminé</span>
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900">Bordeaux <span className="text-slate-400 mx-1">→</span> Toulouse</h3>
                        <div className="flex items-center gap-4 text-sm text-slate-500">
                            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> 14:00 - 16:15</span>
                            <span className="flex items-center gap-1.5"><User className="w-4 h-4" /> Sarah M.</span>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-xl font-bold text-slate-900">18,50€</p>
                        <span className="mt-2 text-sm font-medium text-slate-500 hover:text-slate-900">Reçu</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reservation;
