import React from "react";
import { Download, MoreHorizontal } from "lucide-react";

const Factures = () => {
  return (
    <div id="page-factures" className="h-full flex flex-col overflow-y-auto bg-[#F8F9FC]">
      <header className="bg-white/90 backdrop-blur-md border-b border-slate-100 px-8 py-5 flex items-center justify-between sticky top-0 z-20">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Historique de paiement</h1>
        <span className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">
          <Download className="w-4 h-4" /> Exporter
        </span>
      </header>

      <div className="p-8 max-w-5xl mx-auto w-full">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Description</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Statut</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-right">Montant</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50/50">
                <td className="px-6 py-4 text-sm font-medium text-slate-900">14 Oct, 2023</td>
                <td className="px-6 py-4 text-sm text-slate-500">Trajet Paris - Lyon</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700">
                    Payé
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-bold text-slate-900 text-right">-24,00€</td>
                <td className="px-6 py-4 text-right">
                  <span className="text-slate-400 hover:text-slate-600">
                    <MoreHorizontal className="w-4 h-4" />
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-slate-50/50">
                <td className="px-6 py-4 text-sm font-medium text-slate-900">28 Sep, 2023</td>
                <td className="px-6 py-4 text-sm text-slate-500">Trajet Bordeaux - Toulouse</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700">
                    Payé
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-bold text-slate-900 text-right">-18,50€</td>
                <td className="px-6 py-4 text-right">
                  <span className="text-slate-400 hover:text-slate-600">
                    <MoreHorizontal className="w-4 h-4" />
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-slate-50/50">
                <td className="px-6 py-4 text-sm font-medium text-slate-900">15 Sep, 2023</td>
                <td className="px-6 py-4 text-sm text-slate-500">Remboursement Annulation</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                    Remboursé
                  </span>
                </td>
                <td className="px-6 py-4 text-sm font-bold text-green-600 text-right">+12,00€</td>
                <td className="px-6 py-4 text-right">
                  <span className="text-slate-400 hover:text-slate-600">
                    <MoreHorizontal className="w-4 h-4" />
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Factures;
