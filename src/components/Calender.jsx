import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Calender = () => {
  return (
    <div
      id="page-calendar"
      className="h-full flex flex-col overflow-y-auto bg-[#F8F9FC]"
    >
      <header className="bg-white/90 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            Octobre 2023
          </h1>
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
            <span className="p-1 hover:bg-white rounded shadow-sm transition-all text-slate-600">
              <ChevronLeft className="w-4 h-4" />
            </span>
            <span className="p-1 hover:bg-white rounded shadow-sm transition-all text-slate-600">
              <ChevronRight className="w-4 h-4" />
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 text-xs font-medium bg-white border border-slate-200 text-slate-600 rounded-lg shadow-sm">
            Mois
          </button>
          <button className="px-3 py-1.5 text-xs font-medium bg-slate-100 text-slate-500 rounded-lg hover:text-slate-700">
            Semaine
          </button>
        </div>
      </header>
      <div className="p-6 flex-1">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm h-full flex flex-col">
          {/* Days Header */}
          <div className="grid grid-cols-7 border-b border-slate-100">
            <div className="py-3 text-center text-xs font-semibold text-slate-400 uppercase">
              Lun
            </div>
            <div className="py-3 text-center text-xs font-semibold text-slate-400 uppercase">
              Mar
            </div>
            <div className="py-3 text-center text-xs font-semibold text-slate-400 uppercase">
              Mer
            </div>
            <div className="py-3 text-center text-xs font-semibold text-slate-400 uppercase">
              Jeu
            </div>
            <div className="py-3 text-center text-xs font-semibold text-slate-400 uppercase">
              Ven
            </div>
            <div className="py-3 text-center text-xs font-semibold text-slate-400 uppercase">
              Sam
            </div>
            <div className="py-3 text-center text-xs font-semibold text-slate-400 uppercase">
              Dim
            </div>
          </div>
          {/* Calendar Grid */}
          <div className="grid grid-cols-7 grid-rows-5 flex-1 divide-x divide-y divide-slate-100">
            {/* Empty / Previous Month */}
            <div className="p-2 text-slate-300 bg-slate-50/30 text-sm">28</div>
            <div className="p-2 text-slate-300 bg-slate-50/30 text-sm">29</div>
            <div className="p-2 text-slate-300 bg-slate-50/30 text-sm">30</div>
            {/* Current Month */}
            <div className="p-2 h-32 relative group hover:bg-slate-50 transition-colors">
              <span className="text-sm font-medium text-slate-700">1</span>
            </div>
            <div className="p-2 h-32 relative group hover:bg-slate-50 transition-colors">
              <span className="text-sm font-medium text-slate-700">2</span>
              <div className="mt-2 p-1.5 rounded bg-[#6C5CE7]/10 border-l-2 border-[#6C5CE7] text-[10px] font-medium text-[#6C5CE7] truncate">
                08:00 Paris
              </div>
            </div>
            <div className="p-2 h-32 relative group hover:bg-slate-50 transition-colors">
              <span className="text-sm font-medium text-slate-700">3</span>
            </div>
            <div className="p-2 h-32 relative group hover:bg-slate-50 transition-colors">
              <span className="text-sm font-medium text-slate-700">4</span>
            </div>
            {/* Row 2 */}
            <div className="p-2 h-32 relative group hover:bg-slate-50 transition-colors">
              <span className="text-sm font-medium text-slate-700">5</span>
            </div>
            <div className="p-2 h-32 relative group hover:bg-slate-50 transition-colors">
              <span className="text-sm font-medium text-slate-700">6</span>
              <div className="mt-2 p-1.5 rounded bg-emerald-50 border-l-2 border-emerald-500 text-[10px] font-medium text-emerald-700 truncate">
                19:30 Retour
              </div>
            </div>
            <div className="p-2 h-32 relative group hover:bg-slate-50 transition-colors">
              <span className="text-sm font-medium text-slate-700">7</span>
            </div>
            <div className="p-2 h-32 relative group hover:bg-slate-50 transition-colors">
              <span className="text-sm font-medium text-slate-700">8</span>
            </div>
            <div className="p-2 h-32 relative group hover:bg-slate-50 transition-colors">
              <span className="text-sm font-medium text-slate-700">9</span>
            </div>
            <div className="p-2 h-32 relative group hover:bg-slate-50 transition-colors">
              <span className="text-sm font-medium text-slate-700">10</span>
              <div className="mt-1 p-1.5 rounded bg-amber-50 border-l-2 border-amber-500 text-[10px] font-medium text-amber-700 truncate">
                Maintenance
              </div>
            </div>
            <div className="p-2 h-32 relative group hover:bg-slate-50 transition-colors">
              <span className="text-sm font-medium text-slate-700">11</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calender;
