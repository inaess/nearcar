export default function Blogs() {
  return (
    <section className="px-6 md:px-12 pb-32 max-w-screen-2xl mx-auto space-y-16">
      <section className="space-y-16 py-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-3">
            <span className="text-sm font-medium text-violet-600">
              Blogs et Articles
            </span>
          </div>

          <div className="md:col-span-9 space-y-8">
            <div className="space-y-6">
              <h2 className="font-manrope font-light text-5xl tracking-tight leading-[1.1] text-slate-900 mb-6">
                Gérez tous vos déplacements en un clin mobile.
              </h2>
              <p className="text-lg md:text-xl text-slate-500 leading-relaxed font-normal max-w-2xl">
                Lorem Ipsum is simply dummy text of the printing and typesetting
                industry. Lorem Ipsum has been the industry's standard dummy
                text ever
              </p>
            </div>

            <button className="inline-flex items-center gap-2 bg-violet-600 text-white pl-6 pr-5 py-3 rounded-full text-sm font-medium hover:bg-violet-700 transition-colors duration-200">
              Explorer plus
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="w-4 h-4 stroke-[1.5]"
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
          {[1, 2, 3].map((item) => (
            <div key={item} className="group space-y-5 cursor-pointer">
              <div className="bg-gray-200 rounded-[1.5rem] aspect-[4/5] w-full overflow-hidden transition-transform duration-300 group-hover:scale-[1.02]" />
              <div className="space-y-3">
                <div className="text-sm text-slate-500 font-medium">
                  Juin 25, 2025
                </div>
                <h3 className="text-xl font-medium text-slate-900 leading-snug group-hover:text-violet-600 transition-colors duration-200">
                  Lorem Ipsum is simply dummy text of the industry
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}


