import React from "react";
import { ACCREDITATIONS } from "../../../data/hospitalData";

const AccreditationSection = () => {
  return (
    <section
      id="accreditations"
      className="w-full bg-white border-y border-black/8 py-10 sm:py-12 font-sans"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 xl:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8C001A]">
              Clinical Governance & Empanelments
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#0D1117] mt-1">
              Accredited to national safety & diagnostic standards.
            </h2>
          </div>
          <p className="text-xs text-[#525B66] max-w-sm">
            Verified clinical protocols, NABL lab accuracy, and cashless armed-forces & government schemes.
          </p>
        </div>

        {/* Mobile horizontal scroll / Desktop 4-column hairline grid */}
        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1 sm:pb-0">
          {ACCREDITATIONS.map((item) => (
            <div
              key={item.id}
              className="snap-start shrink-0 w-[72vw] sm:w-auto bg-[#FAF8F5] rounded-2xl p-4 sm:p-5 border border-black/8 flex items-center gap-4 hover:border-[#8C001A]/30 transition-colors"
            >
              <div className="w-16 h-16 rounded-xl bg-white border border-black/6 p-2 flex items-center justify-center shrink-0">
                <img
                  src={item.logo}
                  alt={item.title}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C001A]">
                  {item.code}
                </span>
                <h3 className="text-sm font-bold text-[#0D1117] leading-tight mt-0.5">
                  {item.title}
                </h3>
                <p className="text-[11px] text-[#525B66] leading-snug mt-1 line-clamp-2">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AccreditationSection;
