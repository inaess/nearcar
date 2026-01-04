import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="px-6 md:px-12 pt-16 pb-24 max-w-screen-2xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-slate-200 bg-white shadow-sm mb-8">
            <span className="text-xs font-medium text-[#6C5CE7] bg-indigo-50 px-2 py-0.5 rounded-full">
              New
            </span>
            <span className="text-xs text-slate-500">
              Meilleur application de covoiturage a la rochelle.
            </span>
            <div className="w-2 h-2 rounded-full bg-[#6C5CE7]" />
          </div>

          <h1 className="font-manrope font-light text-5xl tracking-tight leading-[1.1] text-slate-900 mb-6">
            Efficacité et productivité maximales pour vos{" "}
            <span className="text-[#6C5CE7]">trajets.</span>
          </h1>

          <div className="space-y-4">
            <p className="text-lg md:text-xl text-slate-300 max-w-xl font-normal leading-relaxed tracking-tight border-l-2 border-violet-500 pl-6">
              Une expérience fluide conçue pour vous faire gagner du temps et de
              l'argent. Gérez vos trajets instantanément.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button className="group flex items-center gap-3 bg-violet-600 text-white px-8 py-4 rounded-full text-sm font-medium hover:bg-violet-500 transition-all duration-300 shadow-lg shadow-violet-900/20">
                Explorer la carte
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>

              <div className="flex items-center gap-3 px-6 py-4 rounded-full border border-white/10 backdrop-blur-sm bg-white/5">
                <div className="flex -space-x-2">
                  <div className="w-6 h-6 rounded-full bg-slate-700 ring-2 ring-slate-900"></div>
                  <div className="w-6 h-6 rounded-full bg-slate-600 ring-2 ring-slate-900"></div>
                  <div className="w-6 h-6 rounded-full bg-slate-500 ring-2 ring-slate-900"></div>
                </div>
                <span className="text-xs font-medium text-slate-300">
                  +2k utilisateurs actifs
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="lg:col-span-5 lg:pt-4 flex flex-col justify-between h-full">
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-8 md:max-w-md">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s.
          </p>

          <div className="flex items-center gap-4">
            <Link
              to="/signup"
              className="px-8 py-3.5 bg-[#6C5CE7] hover:bg-[#5a4bd1] text-white text-base font-medium rounded-full transition-all shadow-lg shadow-indigo-200/50"
            >
              S'inscrire.
            </Link>
            <a
              href="#"
              className="w-12 h-12 flex items-center justify-center bg-slate-50 hover:bg-slate-100 rounded-full border border-slate-200 transition-colors group"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-5 h-5 text-slate-600 group-hover:translate-x-0.5 transition-transform stroke-[1.5] fill-none"
              >
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

