import React from "react";
import Empr from "../assets/emprunt.jpg";
import Trans from "../assets/transactions.jpg";

export default function BentoGrid() {
  // const bars = [
  //   { h: "h-12", label: "Jan" },
  //   { h: "h-16", label: "Feb" },
  //   { h: "h-10", label: "Mar" },
  //   { h: "h-14", label: "Apr" },
  //   { h: "h-24", label: "Jun", highlight: true },
  // ];

  return (
    <section className="px-6 md:px-12 pb-32 w-full overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:mx-[-36px] xl:mx-[-48px]">
        {/* Card 1: Gauge */}
        <div className="bg-[#735AF3]/5 rounded-3xl p-6 flex flex-col justify-center h-80 relative overflow-hidden group hover:shadow-lg transition-shadow duration-300 lg:translate-x-[-12px] xl:translate-x-[-16px]">
          <div className="absolute inset-0 bg-gradient-to-br from-white to-transparent opacity-50"></div>
          <div className="relative z-10 h-44 md:h-48 flex items-center justify-center">
            <img
              src={Empr}
              alt="Emprunt"
              className="max-w-[95%] md:max-w-[87%] h-full md:h-auto object-contain rounded-md"
            />
          </div>
        </div>

        {/* Card 2: Testimonial */}
        <div className="bg-[#F9FAFB] rounded-3xl p-8 flex flex-col justify-between h-80 group hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-start justify-between">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
              alt="User"
              className="w-16 h-16 rounded-xl object-cover shadow-sm"
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              className="w-8 h-8 text-[#6C5CE7]/20"
              fill="currentColor"
            >
              <path d="M7.17 5.22C4.8 6.46 3 8.93 3 11.72c0 3.03 2.01 5.25 4.86 5.25 2.61 0 4.64-1.92 4.64-4.5 0-2.59-1.98-4.5-4.52-4.5-.51 0-.99.09-1.44.27.54-1.33 1.47-2.19 2.79-2.73l-.16-.29Zm9 0C16.8 6.46 15 8.93 15 11.72c0 3.03 2.01 5.25 4.86 5.25 2.61 0 4.64-1.92 4.64-4.5 0-2.59-1.98-4.5-4.52-4.5-.51 0-.99.09-1.44.27.54-1.33 1.47-2.19 2.79-2.73l-.16-.29Z" />
            </svg>
          </div>
          <div className="mt-4">
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              "Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s."
            </p>
            <div>
              <h4 className="text-base font-semibold text-slate-900 tracking-tight">
                Davis jackson.
              </h4>
              <p className="text-xs text-slate-400">Product manager nearcar.</p>
            </div>
          </div>
        </div>

        {/* Card 3: Bar Chart */}
        <div className="bg-[#F9FAFB] rounded-3xl p-6 flex flex-col justify-center h-80 group hover:shadow-lg transition-shadow duration-300">
          <div className="h-44 md:h-48 rounded-2xl overflow-hidden shadow-sm">
            <img
              src="/src/assets/transactions.jpg"
              alt="Transactions"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Card 4: Image */}
        <div className="h-80 rounded-3xl overflow-hidden relative group hover:shadow-lg transition-shadow duration-300 lg:translate-x-[12px] xl:translate-x-[16px]">
          <img
            src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg"
            alt="Man with mask"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        </div>
      </div>
    </section>
  );
}
