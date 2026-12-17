import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCheckCircle, FaCalendarAlt, FaArrowRight } from "react-icons/fa";
import { PILLARS } from "../../../data/hospitalData";

const WhyChooseUs = ({ onOpenBooking }) => {
  const [activeId, setActiveId] = useState(PILLARS[0].id);
  const current = PILLARS.find((p) => p.id === activeId) || PILLARS[0];

  return (
    <section
      id="pillars"
      className="w-full bg-[#0D1117] text-white py-14 sm:py-20 lg:py-24 font-sans relative overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 xl:px-8 space-y-8 sm:space-y-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[1px] w-6 bg-[#C49B54]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C49B54]">
                Why Index Hospital
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.08] tracking-tight">
              Clinical precision,{" "}
              <span className="italic text-[#E2C285]">accessible to every family.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-white/65 max-w-md leading-relaxed">
            Built around evidence-based medicine, rapid emergency infrastructure, and transparent,
            budget-conscious treatment pathways.
          </p>
        </div>

        {/* Mobile Pillar Switcher Pills (< lg) */}
        <div className="flex lg:hidden items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1">
          {PILLARS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActiveId(p.id)}
              className={`shrink-0 min-h-[40px] px-4 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                activeId === p.id
                  ? "bg-[#C49B54] text-[#0D1117] border-[#C49B54]"
                  : "bg-white/5 text-white/75 border-white/15"
              }`}
            >
              {p.index} · {p.badge}
            </button>
          ))}
        </div>

        {/* Main Split Interactive Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          {/* Desktop Interactive Pillar List */}
          <div className="hidden lg:flex lg:col-span-5 flex-col justify-between gap-3">
            {PILLARS.map((pillar) => {
              const isSelected = pillar.id === activeId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveId(pillar.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-white/[0.08] border-[#C49B54]/60 shadow-lg"
                      : "bg-white/[0.02] border-white/10 hover:bg-white/[0.05] hover:border-white/20"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-[0.18em] ${
                        isSelected ? "text-[#C49B54]" : "text-white/45"
                      }`}
                    >
                      {pillar.index} · {pillar.badge}
                    </span>
                    <FaArrowRight
                      className={`text-xs transition-transform ${
                        isSelected ? "text-[#C49B54] translate-x-0.5" : "text-white/25"
                      }`}
                    />
                  </div>
                  <h3 className="font-serif text-2xl text-white mt-1.5">{pillar.title}</h3>
                  {isSelected && (
                    <p className="text-xs text-white/70 mt-2 leading-relaxed">{pillar.summary}</p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Live Feature Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="h-full rounded-[28px] bg-white/[0.04] border border-white/12 overflow-hidden flex flex-col justify-between"
              >
                {/* Photo Banner */}
                <div className="relative h-56 sm:h-72 lg:h-80 overflow-hidden">
                  <img
                    src={current.image}
                    alt={current.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-[#0D1117]/30 to-transparent" />

                  <div className="absolute bottom-3.5 left-4 right-4 sm:bottom-4 sm:left-5 sm:right-5 flex flex-col items-start min-[400px]:flex-row min-[400px]:items-end justify-between gap-2.5 sm:gap-4">
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C49B54]">
                        {current.badge}
                      </span>
                      <h3 className="font-serif text-xl min-[375px]:text-2xl sm:text-3xl text-white mt-0.5 leading-tight">
                        {current.title}
                      </h3>
                    </div>
                    <div className="bg-[#0D1117]/85 backdrop-blur-md border border-white/15 rounded-2xl px-3.5 py-2 sm:px-4 sm:py-2.5 min-[400px]:text-right shrink-0">
                      <p className="font-serif text-xl sm:text-3xl text-[#E2C285] tabular-nums leading-none">
                        {current.metric}
                      </p>
                      <p className="text-[10px] text-white/70 mt-1">{current.metricLabel}</p>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5 sm:p-7 space-y-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <p className="text-xs sm:text-sm text-white/75 leading-relaxed lg:hidden">
                      {current.summary}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {current.highlights.map((pt) => (
                        <div
                          key={pt}
                          className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/8 flex items-start gap-2.5"
                        >
                          <FaCheckCircle className="text-[#C49B54] text-xs mt-0.5 shrink-0" />
                          <span className="text-xs text-white/85 leading-snug">{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                    <span className="text-xs text-white/55">
                      Available 24×7 at Nemawar Road Campus, Indore
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenBooking?.("")}
                      className="min-h-[42px] px-5 rounded-full bg-[#8C001A] hover:bg-[#A60020] text-white text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <FaCalendarAlt className="text-[#C49B54] text-[11px]" />
                      <span>Book Specialist Review</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
