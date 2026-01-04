import { useState } from "react";

const navLinks = ["Trajets.", "Blogs.", "Contacter nous."];

export function NavigationSheet() {
  const [open, setOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Accueil.");

  const handleLinkClick = (link) => {
    setActiveLink(link);
    setOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="p-2 rounded-full text-slate-700 hover:bg-gray-100 transition-colors"
        aria-label="Toggle menu"
      >
        {open ? (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M18 6L6 18M6 6L18 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 6H20M4 12H20M4 18H20"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      {open && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[45]"
            onClick={() => setOpen(false)}
          />
          
          {/* Sheet */}
          <div className="fixed top-28 right-4 left-4 bg-white/95 backdrop-blur-md border border-gray-200/50 rounded-2xl shadow-xl z-50 p-6 animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="flex flex-col gap-3">
              <button
                onClick={() => handleLinkClick("Accueil.")}
                className="w-full px-4 py-3 rounded-lg bg-[#735af3] text-white text-center transition-all duration-300 ease-in-out hover:bg-[#5d48d9] font-medium"
              >
                Accueil.
              </button>
              {navLinks.map((it) => (
                <button
                  key={it}
                  onClick={() => handleLinkClick(it)}
                  className={`w-full px-4 py-3 rounded-lg text-left transition-all duration-300 ease-in-out font-medium ${
                    activeLink === it
                      ? "bg-[#735af3] text-white"
                      : "text-[#735af3] hover:text-[#5d48d9] hover:bg-gray-50"
                  }`}
                >
                  {it}
                </button>
              ))}
              <button className="w-full mt-2 px-4 py-3 rounded-lg bg-[#735af3] text-white text-center transition-all duration-300 ease-in-out hover:bg-[#5d48d9] font-medium">
                S'inscrire.
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}

