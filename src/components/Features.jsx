import { useEffect, useState } from "react";

const slides = [
  {
    id: "dark-mode",
    badge: "FEATURE 01",
    tag: "Mode Sombre",
    tagColor: "text-violet-300",
    accentDot: "bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.8)]",
    image:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop",
    overlay: "bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent",
    mixBlend: "",
    title: "Confort visuel.",
    description:
      "Naviguez aisément de jour comme de nuit grâce à notre interface adaptative.",
    deco: false,
  },
  {
    id: "geo",
    badge: "FEATURE 02",
    tag: "Géolocalisation",
    tagColor: "text-blue-300",
    accentDot: "bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]",
    image:
      "https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?q=80&w=1000&auto=format&fit=crop",
    overlay: "bg-slate-900/80 mix-blend-multiply",
    mixBlend: "mix-blend-overlay",
    title: "Suivi temps réel.",
    description:
      "Visualisez les conducteurs à proximité et partagez votre position.",
    deco: true,
  },
];

export default function Features() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((prev) => (prev + 1) % slides.length),
      6500
    );
    return () => clearInterval(id);
  }, []);

  const goTo = (dir) => {
    setIndex((prev) => {
      const next = dir === "next" ? prev + 1 : prev - 1;
      return (next + slides.length) % slides.length;
    });
  };

  return (
    <section className="py-16 max-w-[81%] mx-auto px-6 sm:px-8 lg:px-12">
      <div className="flex items-center justify-between mb-8">
        <div className="space-y-2">
          <span className="text-xs font-medium tracking-[0.2em] uppercase text-slate-400">
            Features
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
            Expériences futuristes, prêtes à l'emploi.
          </h2>
        </div>
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => goTo("prev")}
            className="w-12 h-12 rounded-full border border-white/10 text-slate-300 hover:text-white hover:border-violet-400 transition-colors flex items-center justify-center"
            aria-label="Précédent"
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
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            onClick={() => goTo("next")}
            className="w-12 h-12 rounded-full border border-white/10 text-slate-300 hover:text-white hover:border-violet-400 transition-colors flex items-center justify-center"
            aria-label="Suivant"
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
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      <div className="relative">
        <div className="h-[520px] relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-slate-950 to-slate-900">
          {slides.map((slide, i) => (
            <article
              key={slide.id}
              className={`absolute inset-0 rounded-[2.5rem] overflow-hidden transition-all duration-700 ${
                i === index
                  ? "opacity-100 translate-x-0 scale-100"
                  : "opacity-0 translate-x-6 scale-95 pointer-events-none"
              }`}
            >
              <div className="absolute inset-0">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${slide.mixBlend} ${
                    i === index ? "scale-100" : "scale-105"
                  } opacity-60`}
                />
                <div className={`absolute inset-0 ${slide.overlay}`} />

                {slide.deco && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-30">
                    <div className="w-64 h-64 border border-violet-500/30 rounded-full animate-[ping_3s_ease-in-out_infinite]"></div>
                    <div className="absolute w-48 h-48 border border-violet-500/50 rounded-full"></div>
                  </div>
                )}
              </div>

              <div className="absolute top-8 left-8 text-xs font-mono text-white/60 bg-white/10 px-3 py-1 rounded-full backdrop-blur-md">
                {slide.badge}
              </div>

              <div className="absolute bottom-0 left-0 p-10 max-w-md space-y-3">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${slide.accentDot}`}></div>
                  <span className={`text-sm font-medium ${slide.tagColor}`}>
                    {slide.tag}
                  </span>
                </div>
                <h3 className="text-4xl font-medium text-white tracking-tight">
                  {slide.title}
                </h3>
                <p className="text-slate-300/90 leading-relaxed">
                  {slide.description}
                </p>
              </div>

              <div className="absolute bottom-6 right-6 flex items-center gap-3">
                <button
                  onClick={() => goTo("prev")}
                  className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-white/80 hover:text-white hover:border-violet-400 transition-colors backdrop-blur-sm bg-white/5"
                  aria-label="Précédent"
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
                    <path d="M14 18l-6-6 6-6" />
                  </svg>
                </button>
                <button
                  onClick={() => goTo("next")}
                  className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-white/80 hover:text-white hover:border-violet-400 transition-colors backdrop-blur-sm bg-white/5"
                  aria-label="Suivant"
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
                    <path d="m10 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="flex items-center justify-center gap-3 mt-6">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              onClick={() => setIndex(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === index
                  ? "w-8 bg-violet-400 shadow-[0_0_12px_rgba(139,92,246,0.6)]"
                  : "w-2.5 bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Aller au slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
