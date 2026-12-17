import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaCalendarAlt, FaArrowRight, FaQuoteLeft } from "react-icons/fa";
import { TESTIMONIALS } from "../../../data/hospitalData";

const PhilosophySection = ({ onOpenBooking }) => {
  const [activeTab, setActiveTab] = useState("Excellence");

  const values = [
    {
      name: "Excellence",
      kicker: "Evidence-Based Care",
      desc: "With a strong emphasis on cutting-edge medical technologies and evidence-based practices, we strive for clinical excellence. Our specialists collaborate across disciplines to deliver safe, timely, and effective care—measured by outcomes and patient experience.",
    },
    {
      name: "Community",
      kicker: "Outreach & Preventive Access",
      desc: "Our philosophy extends beyond our facilities through community outreach, screenings, and health education. We partner with local organisations to improve access, raise awareness, and empower families to take charge of their health.",
    },
    {
      name: "Integrity",
      kicker: "Transparent & Ethical",
      desc: "At Index Hospital, integrity guides every decision. Transparent communication, respect, and empathy shape personalised care plans—so every patient feels heard, safe, and supported throughout their journey.",
    },
  ];

  const activeValue = values.find((v) => v.name === activeTab) || values[0];

  return (
    <section id="philosophy" className="w-full bg-[#FAF8F5] py-14 sm:py-20 lg:py-24 font-sans border-b border-black/6">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 xl:px-8 space-y-12 sm:space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* LEFT: Official Philosophy & Core Values Tabs */}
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
                  Our Philosophy
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0D1117] leading-[1.08] tracking-tight">
                Compassion in action,{" "}
                <span className="italic text-[#8C001A]">every day.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#525B66] leading-relaxed">
                Our core values at Index Super Speciality Hospital revolve around providing patient-centric care
                and achieving excellence. We believe in delivering compassionate and personalized healthcare that not
                only treats ailments but also nurtures overall well-being.
              </p>
            </div>

            {/* Segmented Tab Control */}
            <div className="space-y-3">
              <div
                role="tablist"
                aria-label="Hospital core values"
                className="grid grid-cols-3 w-full sm:w-auto sm:inline-flex p-1 rounded-full bg-white border border-black/8"
              >
                {values.map((v) => (
                  <button
                    key={v.name}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === v.name}
                    onClick={() => setActiveTab(v.name)}
                    className={`min-h-[38px] px-2.5 sm:px-5 rounded-full text-xs font-bold transition-all cursor-pointer text-center ${
                      activeTab === v.name
                        ? "bg-[#0D1117] text-white shadow-xs"
                        : "text-[#525B66] hover:text-[#0D1117]"
                    }`}
                  >
                    {v.name}
                  </button>
                ))}
              </div>

              <div className="bg-white rounded-2xl p-5 border border-black/8 space-y-1.5 shadow-2xs">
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
                className="min-h-[46px] px-5 rounded-full bg-white hover:bg-gray-50 border border-black/10 text-[#0D1117] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <span>Explore Departments</span>
                <FaArrowRight className="text-[10px]" />
              </a>
            </div>
          </motion.div>

          {/* RIGHT: Official Doctor–Patient Compassion Photo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6 order-1 lg:order-2"
          >
            <div className="relative rounded-[28px] overflow-hidden border border-black/8 shadow-[0_24px_60px_rgba(13,17,23,0.1)]">
              <img
                src="https://res.cloudinary.com/xnpswwjl/image/upload/v1797490579/index-hospital/official/hero/bsdt9yy0vdkqd1qq31sd.jpg"
                alt="Doctor interacting warmly with patient at Index Hospital"
                className="w-full h-[280px] sm:h-[400px] lg:h-[460px] object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 text-white">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E2C285]">
                  Strong Doctor–Patient Interaction
                </p>
                <p className="font-serif text-xl sm:text-2xl mt-0.5">
                  Patient-centric, multidisciplinary & evidence-based
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Patient Testimonials Strip from indexhospital.in */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-5 sm:p-6 border border-black/8 flex flex-col justify-between gap-4"
            >
              <div className="flex items-start gap-3">
                <FaQuoteLeft className="text-[#C49B54] text-lg shrink-0 mt-1" />
                <p className="text-xs sm:text-sm text-[#0D1117]/85 leading-relaxed italic">
                  “{t.quote}”
                </p>
              </div>
              <div className="pl-7 border-t border-black/5 pt-3 flex items-center justify-between text-xs">
                <span className="font-bold text-[#0D1117]">{t.author}</span>
                <span className="text-[#525B66]">{t.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
