import React from "react";
import { UserPlus, Star } from "lucide-react";

const Covoitures = () => {
  return (
    <div id="page-covoitureurs" className="h-full flex flex-col overflow-y-auto bg-[#F8F9FC]">
      <header className="bg-white/90 backdrop-blur-md border-b border-slate-100 px-8 py-5 flex items-center justify-between sticky top-0 z-20">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Mon Réseau</h1>
        <span className="flex items-center gap-2 px-4 py-2 bg-white text-slate-900 border-2 border-slate-200  hover:cursor-pointer text-sm font-medium rounded-lg hover:bg-slate-200 transition-colors">
          <UserPlus className="w-4 h-4" /> Inviter
        </span>
      </header>

      <div className="p-8 max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Profile Card 1 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
            <img
              src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
              className="w-20 h-20 rounded-full object-cover mb-4 ring-4 ring-slate-50"
              alt="Ariyan Josef"
            />
            <h3 className="text-lg font-bold text-slate-900">Ariyan Josef</h3>
            <p className="text-sm text-slate-500">Conducteur Régulier</p>
            <div className="flex items-center gap-1 mt-2 mb-4">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="text-sm font-bold text-slate-900 hover:cursor-pointer">4.9</span>
            </div>
            <div className="flex gap-2 w-full">
              <span className="flex-1 py-2 text-sm font-medium border border-slate-200 rounded-lg hover:bg-slate-50 hover:cursor-pointer">
                Profil
              </span>
              <span className="flex-1 py-2 text-sm font-medium bg-[#6C5CE7] text-white rounded-lg hover:bg-[#5a4bd1] hover:cursor-pointer">
                Message
              </span>
            </div>
          </div>

          {/* Profile Card 2 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
              className="w-20 h-20 rounded-full object-cover mb-4 ring-4 ring-slate-50"
              alt="Sophia Williams"
            />
            <h3 className="text-lg font-bold text-slate-900">Sophia Williams</h3>
            <p className="text-sm text-slate-500">Passagère</p>
            <div className="flex items-center gap-1 mt-2 mb-4">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="text-sm font-bold text-slate-900 hover:cursor-pointer">5.0</span>
            </div>
            <div className="flex gap-2 w-full">
              <span className="flex-1 py-2 text-sm font-medium border border-slate-200 rounded-lg hover:bg-slate-50 hover:cursor-pointer">
                Profil
              </span>
              <span className="flex-1 py-2 text-sm font-medium bg-[#6C5CE7] text-white rounded-lg hover:bg-[#5a4bd1] hover:cursor-pointer">
                Message
              </span>
            </div>
          </div>

          {/* Profile Card 3 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
              className="w-20 h-20 rounded-full object-cover mb-4 ring-4 ring-slate-50"
              alt="Arthur T."
            />
            <h3 className="text-lg font-bold text-slate-900">Arthur T.</h3>
            <p className="text-sm text-slate-500">Conducteur Occasionnel</p>
            <div className="flex items-center gap-1 mt-2 mb-4">
              <Star className="w-4 h-4 text-slate-300 fill-slate-300" />
              <span className="text-sm font-bold text-slate-900 hover:cursor-pointer">Nouveau</span>
            </div>
            <div className="flex gap-2 w-full">
              <span className="flex-1 py-2 text-sm font-medium border border-slate-200 rounded-lg hover:bg-slate-50 hover:cursor-pointer">
                Profil
              </span>
              <span className="flex-1 py-2 text-sm font-medium bg-[#6C5CE7] text-white rounded-lg hover:bg-[#5a4bd1] hover:cursor-pointer">
                Message
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Covoitures;
