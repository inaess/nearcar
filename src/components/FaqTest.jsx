export default function FaqTest() {
  const faqItems = [
    "Trouvez instantanément le covoiturage idéal sur notre application.",
    "Trouvez instantanément le covoiturage idéal sur notre application.",
    "Trouvez instantanément le covoiturage idéal sur notre application.",
    "Trouvez instantanément le covoiturage idéal sur notre application.",
    // Placeholder row (opacity text in original design)
    "Hidden Text Placeholder",
  ];

  const testimonials = [
    {
      quote:
        "“Lorem Ipsum is simply dummy text of the printing and typesetting industry.Lorem Ipsum is simply dummy text of the printing and typesetting industry.Lorem Ipsum is simply dummy text of the printing and typesetting industry.”",
      name: "Lincoln Levin",
      title: "Product Manager at Swift.",
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop",
    },
    {
      quote:
        "“Lorem Ipsum is simply dummy text of the printing and typesetting industry.Lorem Ipsum is simply dummy text of the printing and typesetting industry.Lorem Ipsum is simply dummy text of the printing and typesetting industry.”",
      name: "Samia Lamine",
      title: "Developpeur web.",
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
    },
    {
      quote:
        "“Lorem Ipsum is simply dummy text of the printing and typesetting industry.Lorem Ipsum is simply dummy text of the printing and typesetting industry.Lorem Ipsum is simply dummy text of the printing and typesetting industry.”",
      name: "Nickolas jackson",
      title: "Equiper polyvalant Burger King la rochelle.",
      img: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=150&auto=format&fit=crop",
    },
  ];

  return (
    <section className="px-6 md:px-12 pb-32 max-w-screen-2xl mx-auto space-y-16">
      {/* FAQ Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start pt-16">
        <div className="lg:col-span-5 space-y-6">
          <span className="text-sm font-medium text-violet-600 block">
            Questions & Reponse
          </span>
          <h2 className="font-manrope font-light text-5xl tracking-tight leading-[1.1] text-slate-900 mb-6">
            Les question les plus frequentes qui ce pose.
          </h2>
        </div>

        <div className="lg:col-span-7 space-y-4">
          {faqItems.map((text, idx) => (
            <div
              key={idx}
              className="group bg-slate-50/80 rounded-2xl p-6 md:px-8 md:py-6 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-100 transition-colors"
            >
              <span
                className={`text-base md:text-lg font-medium text-slate-900 ${
                  idx === faqItems.length - 1 ? "opacity-0" : ""
                }`}
              >
                {text}
              </span>
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-violet-600 flex items-center justify-center">
                <div className="w-3 h-3 border-2 border-white rounded-full"></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start pt-16">
        <div className="lg:col-span-5 space-y-6">
          <span className="text-sm font-medium text-violet-600 block">
            Les testimonials
          </span>
          <h2 className="font-manrope font-light text-5xl tracking-tight leading-[1.1] text-slate-900 mb-6">
            Les question les plus frequentes qui ce pose.
          </h2>
          <p className="text-lg text-slate-500 leading-relaxed max-w-md pt-2">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry.
          </p>
        </div>

        <div className="lg:col-span-7 space-y-8">
          {testimonials.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-50/80 rounded-[2rem] p-8 md:p-10 space-y-8"
            >
              <p className="text-lg text-slate-800 leading-relaxed">
                {item.quote}
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover grayscale"
                />
                <div>
                  <div className="text-base font-medium text-slate-900">
                    {item.name}
                  </div>
                  <div className="text-sm text-slate-500">{item.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}


