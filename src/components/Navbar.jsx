import { Link } from "react-router-dom";

const navItems = [
  { label: "Accueil.", active: true },
  { label: "Trajets.", active: false },
  { label: "Blogs.", active: false },
  { label: "Contacter nous.", active: false },
];

export default function Navbar() {
  return (
    <nav className="w-full pt-6 pb-4 px-6 md:px-12 flex items-center justify-between relative z-50">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="relative flex items-center justify-center text-[#6C5CE7]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="w-7 h-7 stroke-[1.5] fill-none"
          >
            <path
              d="M3 13c.3-2.6 2.5-5 5-5h8c2.5 0 4.7 2.4 5 5M7 16h10M6 16a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm16 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="absolute -right-1 -top-1 w-2 h-2 bg-[#6C5CE7] rounded-full border-2 border-white" />
        </div>
        <span className="text-xl font-semibold tracking-tight text-slate-900">
          nearcar
        </span>
      </div>

      {/* Center Menu */}
      <div className="hidden md:flex items-center bg-slate-50/80 backdrop-blur-sm border border-slate-100 rounded-full p-1.5 gap-1 shadow-sm">
        {navItems.map((item) => (
          <a
            key={item.label}
            href="#"
            className={`px-5 py-2 text-sm font-medium rounded-full transition-colors ${
              item.active
                ? "bg-[#6C5CE7] text-white"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            {item.label}
          </a>
        ))}
      </div>

      {/* CTA + Mobile */}
      <div className="flex items-center gap-3">
        <Link
          to="/signup"
          className="hidden md:block px-6 py-2.5 bg-[#6C5CE7] hover:bg-[#5a4bd1] text-white text-sm font-medium rounded-full transition-colors shadow-md shadow-indigo-200"
        >
          S'inscrire.
        </Link>
        <button className="md:hidden text-slate-900" aria-label="Open menu">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="w-6 h-6 stroke-[1.5] fill-none"
          >
            <path
              d="M4 6h16M4 12h16M4 18h16"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </nav>
  );
}
