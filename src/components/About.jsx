export default function About() {
  return (
    <section className="px-6 md:px-12 pb-32 max-w-screen-2xl mx-auto space-y-16">
      {/* SECTION 1: Two column text layout */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        <div className="md:col-span-3">
          <span className="text-sm font-medium text-violet-600">
            A propos de nous ?
          </span>
        </div>

        <div className="md:col-span-9 space-y-8">
          <h1 className="font-manrope font-light text-5xl tracking-tight leading-[1.1] text-slate-900 mb-6">
            Trouvez instantanément le covoiturage idéal sur notre application.
          </h1>

          <p className="text-lg md:text-xl text-slate-500 leading-relaxed font-normal max-w-3xl">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s.Lorem Ipsum is simply dummy text of the
            printing and typesetting industry.
          </p>
        </div>
      </section>

      {/* SECTION 2: Vertical Stack with Purple Headline */}
      <section className="max-w-4xl">
        <div className="space-y-6">
          <span className="text-sm font-medium text-violet-600 block">
            A propos de nous ?
          </span>

          <h1 className="font-manrope font-light text-5xl tracking-tight leading-[1.1] text-slate-900 mb-6">
            Trouvez instantanément le covoiturage idéal sur notre application.
          </h1>

          <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-normal pt-2">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s.Lorem Ipsum is simply dummy text of the
            printing and typesetting industry.
          </p>
        </div>
      </section>

      {/* SECTION 3: Dark Mode Phone Mockup Feature */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Mockup Image Area */}
        <div className="relative w-full aspect-[4/3] lg:aspect-square bg-slate-100 rounded-[2.5rem] overflow-hidden shadow-sm ring-1 ring-slate-900/5">
          <img
            src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop"
            alt="Phone Interface"
            className="absolute inset-0 w-full h-full object-cover transform scale-105 hover:scale-100 transition duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/40 to-transparent mix-blend-multiply"></div>
        </div>

        {/* Content */}
        <div className="space-y-8">
          <div className="space-y-6">
            <span className="text-sm font-medium text-violet-600 block">
              A propos de nous ?
            </span>

            <h1 className="font-manrope font-light text-5xl tracking-tight leading-[1.1] text-slate-900 mb-6">
              Trouvez instantanément le covoiturage idéal sur notre application.
            </h1>

            <p className="text-lg text-slate-400 leading-relaxed font-normal">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the typesetting industry's standard
              dum.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button className="bg-violet-600 text-white px-8 py-3.5 rounded-full text-sm font-medium hover:bg-violet-700 transition-colors duration-200">
              S'inscrire.
            </button>
            <button className="group flex items-center justify-center w-12 h-12 rounded-full bg-violet-50 text-violet-600 hover:bg-violet-100 transition-colors duration-200">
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

      {/* SECTION 4: Blue Map Illustration Feature */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Illustration Image Area */}
        <div className="relative w-full aspect-[4/3] lg:aspect-square bg-blue-600 rounded-[2.5rem] overflow-hidden shadow-xl shadow-blue-900/20 group">
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop"
            alt="App Map Interface"
            className="absolute inset-0 w-full h-full object-cover opacity-90 mix-blend-overlay"
          />

          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 to-blue-800/90"></div>

          <div className="absolute inset-0 p-12 flex flex-col justify-center items-center">
            <div className="relative w-full max-w-sm">
              {/* Card 1 */}
              <div className="absolute top-0 right-0 transform -translate-y-12 translate-x-4 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex items-center gap-3 shadow-lg">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="text-white w-5 h-5 stroke-[1.5] fill-none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Z" />
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  </svg>
                </div>
                <div className="text-white text-xs font-medium leading-tight">
                  Besoin d'une
                  <br />
                  compagnent
                </div>
              </div>

              {/* Card 2 */}
              <div className="absolute bottom-0 left-0 transform translate-y-12 -translate-x-4 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex items-center gap-3 shadow-lg z-20">
                <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="text-white w-5 h-5 stroke-[1.5] fill-none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 13h2l1.6-4.79A2 2 0 0 1 8.51 6h6.98a2 2 0 0 1 1.91 1.3L19 13h2" />
                    <path d="M5 18a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
                    <path d="M19 18a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
                    <path d="M7 18h10" />
                  </svg>
                </div>
                <div className="text-white text-xs font-medium leading-tight">
                  Simple
                  <br />
                  à choisir
                </div>
              </div>

              {/* Phone container */}
              <div className="bg-slate-900 border-4 border-slate-800 rounded-[2rem] p-2 shadow-2xl relative z-10 transform rotate-[-6deg] group-hover:rotate-0 transition duration-500">
                <div className="bg-slate-100 rounded-[1.5rem] h-64 w-40 overflow-hidden relative">
                  <div className="absolute top-4 left-4 right-4 h-32 border-l-4 border-blue-400/50"></div>
                  <div className="absolute top-12 left-4 w-24 h-0.5 bg-blue-400"></div>
                  <div className="absolute top-24 left-8 w-24 h-0.5 bg-gray-300"></div>
                  <div className="absolute top-10 left-3 w-3 h-3 bg-blue-500 rounded-full ring-2 ring-white"></div>
                  <div className="absolute top-32 left-20 w-3 h-3 bg-slate-400 rounded-full ring-2 ring-white"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <span className="text-sm font-medium text-blue-600 block">
            A propos de nous ?
          </span>
          <h1 className="font-manrope font-light text-5xl tracking-tight leading-[1.1] text-slate-900 mb-6">
            Une cartographie précise pour des trajets encore plus simples.
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed font-normal max-w-xl">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s. Lorem Ipsum is simply dummy text of the
            printing and typesetting industry.
          </p>
          <div className="flex items-center gap-4">
            <button className="bg-violet-600 text-white px-8 py-3.5 rounded-full text-sm font-medium hover:bg-violet-700 transition-colors duration-200">
              S'inscrire.
            </button>
            <button className="group flex items-center justify-center w-12 h-12 rounded-full bg-violet-50 text-violet-600 hover:bg-violet-100 transition-colors duration-200">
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


