import { useState } from "react";
import { cn } from "../lib/utils";

const navLinks = ["Accueil", "Trajets", "Blogs", "Contacter nous"];

export function NavMenu({ className }) {
  const [activeLink, setActiveLink] = useState("Accueil.");

  return (
    <nav className={cn("flex items-center", className)}>
      {/* All nav links inside the container, including Accueil */}
      <div className="flex items-center gap-6 bg-gray-50 rounded-lg px-5 py-2.5">
        {navLinks.map((item) => (
          <a
            key={item}
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setActiveLink(item);
            }}
            className={`px-2 text-lg transition-colors duration-300 ease-in-out font-inter ${
              activeLink === item
                ? "bg-[#735af3] text-white font-medium rounded-lg px-4 py-2"
                : "text-[#735af3] font-light hover:text-[#5d48d9]"
            }`}
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  );
}

