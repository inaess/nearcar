import { useState } from "react";
import imgLogo from "../assets/logo.svg";

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="bg-white dark:bg-slate-900 border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 grid grid-cols-3 items-center">
        <div className="col-start-1 flex items-center">
          <a href="#" className="flex items-center gap-3">
            <img
              src={imgLogo}
              alt="nearcar"
              className="h-10 w-auto object-contain"
            />
          </a>
        </div>

        <div className="col-start-2 justify-self-center">
          <nav className="hidden md:flex items-center gap-8 text-slate-700 dark:text-slate-200">
            <a href="#features" className="hover:text-purple-600">
              Fonctionnalités
            </a>
            <a href="#pricing" className="hover:text-purple-600">
              Tarifs
            </a>
            <a href="#faq" className="hover:text-purple-600">
              FAQ
            </a>
          </nav>
        </div>

        <div className="col-start-3 flex items-center justify-end gap-3">
          <div className="hidden md:flex items-center">
            <a
              className="px-4 py-2 rounded-md bg-purple-600 text-white hover:opacity-95"
              href="#"
            >
              Get started
            </a>
          </div>

          <button
            className="md:hidden p-2 rounded-md text-slate-700 dark:text-slate-200"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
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
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-t">
          <div className="px-6 py-4 flex flex-col gap-3">
            <a href="#features" className="block">
              Fonctionnalités
            </a>
            <a href="#pricing" className="block">
              Tarifs
            </a>
            <a href="#faq" className="block">
              FAQ
            </a>
            <a
              className="block mt-2 px-4 py-2 rounded-md bg-purple-600 text-white"
              href="#"
            >
              Get started
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
