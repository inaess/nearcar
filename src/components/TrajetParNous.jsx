export default function TrajetParNous() {
  return (
    <section className="px-6 md:px-12 pb-32 max-w-screen-2xl mx-auto space-y-16">
      {/* SECTION 5: Text Header Variation */}
      <section className="max-w-4xl pt-12">
        <div className="space-y-6">
          <span className="text-sm font-medium text-violet-600 block">
            Trajet par tout
          </span>

          <h2 className="font-manrope font-light text-5xl tracking-tight leading-[1.1] text-slate-900 mb-6">
            Trouvez instantanément le covoiturage idéal sur notre application.
          </h2>

          <p className="text-lg md:text-xl text-slate-500 leading-relaxed font-normal pt-2">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s.Lorem Ipsum is simply dummy text of the
            printing and typesetting industry.
          </p>
        </div>
      </section>

      {/* SECTION 6: Large Banner Card */}
      <section className="relative w-full bg-[#c4c4c4] rounded-[2.5rem] overflow-hidden min-h-[560px] flex items-end shadow-sm">
        <div className="relative z-10 p-8 md:p-14 lg:p-16 space-y-8 w-full max-w-3xl">
          <div className="space-y-4">
            <h2 className="font-manrope font-light text-5xl tracking-tight leading-[1.1] text-slate-100 mb-6">
              Gérez tous vos déplacements en un clin d'œil depuis votre mobile.
            </h2>
            <p className="text-lg md:text-xl text-white/90 font-normal leading-relaxed max-w-xl">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button className="bg-violet-600 text-white px-8 py-3.5 rounded-full text-sm font-medium hover:bg-violet-700 transition-colors duration-200">
              S'inscrire.
            </button>
            <button className="group flex items-center justify-center w-12 h-12 rounded-full bg-white text-slate-900 hover:bg-slate-50 transition-colors duration-200">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-5 h-5 stroke-[1.5] group-hover:translate-x-0.5 transition-transform"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </section>
    </section>
  );
}


