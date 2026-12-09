import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaCalendarAlt, FaArrowRight } from "react-icons/fa";

const PhilosophySection = ({ onOpenBooking }) => {
  const [activeTab, setActiveTab] = useState("Excellence");

  const values = [
    {
      name: "Excellence",
      kicker: "Evidence-Based Protocols",
      desc: "We pursue clinical rigor through modern surgical technology, multidisciplinary case reviews, and continuous quality auditing across every ICU and ward.",
    },
    {
      name: "Community",
      kicker: "Healthcare Beyond Walls",
      desc: "From free rural screening drives across Malwa to cashless PM Relief trauma stabilization, we serve every stratum of society with equal dignity.",
    },
    {
      name: "Integrity",
      kicker: "Transparent Guidance",
      desc: "Ethical diagnostics, clear treatment estimates, and honest clinical counsel ensure families never face uncertainty during critical medical decisions.",
    },
  ];

  const activeValue = values.find((v) => v.name === activeTab) || values[0];

  return (
    <section id="philosophy" className="w-full bg-white py-14 sm:py-20 lg:py-24 font-sans border-b border-black/6">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 xl:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* LEFT: Editorial Philosophy & Interactive Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-6 order-2 lg:order-1"
          >
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[1px] w-6 bg-[#8C001A]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8C001A]">
                  Our Care Philosophy
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0D1117] leading-[1.08] tracking-tight">
                Healing guided by{" "}
                <span className="italic text-[#8C001A]">trust, dignity & restraint.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#525B66] leading-relaxed">
                True healthcare pairs decisive surgical expertise with calm, unhurried human care.
                Every recovery suite, ICU protocol, and outpatient desk at Index Hospital is designed
                to reduce anxiety for patients and their families.
              </p>
            </div>

            {/* Segmented Tab Control */}
            <div className="space-y-3">
              <div className="inline-flex p-1 rounded-full bg-[#FAF8F5] border border-black/8">
                {values.map((v) => (
                  <button
                    key={v.name}
                    type="button"
                    onClick={() => setActiveTab(v.name)}
                    className={`min-h-[38px] px-4 sm:px-5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      activeTab === v.name
                        ? "bg-[#0D1117] text-white shadow-xs"
                        : "text-[#525B66] hover:text-[#0D1117]"
                    }`}
                  >
                    {v.name}
                  </button>
                ))}
              </div>

              <div className="bg-[#FAF8F5] rounded-2xl p-5 border border-black/8 space-y-1.5">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8C001A]">
                  {activeValue.kicker}
                </p>
                <p className="text-xs sm:text-sm text-[#0D1117]/85 leading-relaxed">
                  {activeValue.desc}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenBooking?.("")}
                className="min-h-[46px] px-6 rounded-full bg-[#8C001A] hover:bg-[#5E0011] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <FaCalendarAlt className="text-[#C49B54] text-xs" />
                <span>Book Appointment</span>
              </button>
              <a
                href="#departments"
                className="min-h-[46px] px-5 rounded-full bg-[#FAF8F5] hover:bg-gray-100 border border-black/10 text-[#0D1117] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <span>Browse Specialties</span>
                <FaArrowRight className="text-[10px]" />
              </a>
            </div>
          </motion.div>

          {/* RIGHT: Sunlit Patient Recovery Sanctuary Photo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6 order-1 lg:order-2"
          >
            <div className="relative rounded-[28px] overflow-hidden border border-black/8 shadow-[0_24px_60px_rgba(13,17,23,0.1)]">
              <img
                src="/images/deluxe-patient-suite.jpg"
                alt="Index Hospital Deluxe Patient Recovery Suite"
                className="w-full h-[280px] sm:h-[400px] lg:h-[460px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-end justify-between gap-4 text-white">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E2C285]">
                    Patient-Centered Architecture
                  </p>
                  <p className="font-serif text-xl sm:text-2xl mt-0.5">
                    Private suites built for calm recovery
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
