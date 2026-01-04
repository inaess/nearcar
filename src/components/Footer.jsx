export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-20 pb-10 mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-6 h-6 text-violet-500 fill-violet-500"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8Z" />
              </svg>
              <span className="text-2xl font-semibold tracking-tighter text-white">
                Nearcar
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
              Libérez le potentiel de vos trajets. Une infrastructure complète
              pour la mobilité de demain.
            </p>
            <button className="flex items-center gap-2 text-xs font-medium text-slate-400 border border-white/10 px-3 py-2 rounded-lg hover:border-violet-500 transition-colors">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              Système Opérationnel
            </button>
          </div>

          <div>
            <h4 className="text-xs font-mono text-slate-500 mb-6 uppercase tracking-wider">
              Compagnie
            </h4>
            <ul className="space-y-4 text-sm">
              <li>
                <a
                  href="#"
                  className="text-slate-500 hover:text-violet-400 transition-colors"
                >
                  À propos
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-500 hover:text-violet-400 transition-colors"
                >
                  Carrières
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-500 hover:text-violet-400 transition-colors"
                >
                  Presse
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono text-slate-500 mb-6 uppercase tracking-wider">
              Solutions
            </h4>
            <ul className="space-y-4 text-sm">
              <li>
                <a
                  href="#"
                  className="text-slate-500 hover:text-violet-400 transition-colors"
                >
                  Conducteurs
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-500 hover:text-violet-400 transition-colors"
                >
                  Passagers
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-500 hover:text-violet-400 transition-colors"
                >
                  Entreprise
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono text-slate-500 mb-6 uppercase tracking-wider">
              Suivez-nous
            </h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-slate-500 hover:text-violet-400 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.5 17.3-18 10 2.2.1 4.4-.6 6-2C3 13.5.5 7.5 3 4c2.2 2.6 5.4 4.2 8.8 4-.8-3.4 3.7-5.4 6-3 1.2 0 3-1 3-1Z" />
                </svg>
              </a>
              <a
                href="#"
                className="text-slate-500 hover:text-violet-400 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="4" ry="4" />
                  <circle cx="12" cy="12" r="3.5" />
                  <path d="M17.5 6.5h.01" />
                </svg>
              </a>
              <a
                href="#"
                className="text-slate-500 hover:text-violet-400 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6.13V22" />
                  <path d="M8 8a6 6 0 0 0-6 6.13V22" />
                  <circle cx="12" cy="7" r="4" />
                  <path d="M12 11v11" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-xs text-slate-600 font-medium">
          <p>&copy; 2026 Nearcar Inc. Conçu pour le futur.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a
              href="#"
              className="text-slate-500 hover:text-violet-400 transition-colors"
            >
              Confidentialité
            </a>
            <a
              href="#"
              className="text-slate-500 hover:text-violet-400 transition-colors"
            >
              Conditions
            </a>
            <a
              href="#"
              className="text-slate-500 hover:text-violet-400 transition-colors"
            >
              Cookies
            </a>
          </div>
        </div>

        <div className="flex justify-center mt-12 opacity-20">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="w-24 h-12 text-violet-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18.7 13.3a4 4 0 1 0-5.7 0l5.7 5.7a4 4 0 1 0 0-5.7Zm-7.7 0-5.7 5.7a4 4 0 1 1 0-5.7 4 4 0 1 1 5.7 0Z" />
          </svg>
        </div>
      </div>
    </footer>
  );
}

