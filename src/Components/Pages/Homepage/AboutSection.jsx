import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowRight,
  FaCheckCircle,
  FaMapMarkerAlt,
  FaPlay,
  FaTimes,
  FaCalendarAlt,
} from "react-icons/fa";
import { HOSPITAL_INFO } from "../../../data/hospitalData";

const AboutSection = ({ onOpenBooking }) => {
  const [tourOpen, setTourOpen] = useState(false);

  const milestones = [
    { value: "100+", label: "Specialist Doctors" },
    { value: "15+", label: "Critical-Care ICU Units" },
    { value: "24×7", label: "Emergency & Cath Lab" },
    { value: "NABH", label: "Hospital Accredited" },
  ];

  const capabilities = [
    "Patient-Centered Hospital Care & Strong Doctor–Patient Interaction",
    "Cath Lab, MRI, Siemens CT Scan & NABL-Certified Diagnostic Labs",
    "Government Schemes: ECHS, ESIC, Janani Suraksha & Sanjivni Yojna",
  ];

  return (
    <section id="about" className="w-full bg-[#FAF8F5] py-14 sm:py-20 lg:py-24 font-sans">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 xl:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* LEFT: Official Campus Aerial Photography */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-[28px] overflow-hidden bg-[#0D1117] shadow-[0_24px_60px_rgba(13,17,23,0.12)] border border-black/10 group">
              <img
                src="https://res.cloudinary.com/xnpswwjl/image/upload/v1797490585/index-hospital/official/hero/smthnurev2dnpw8buzkp.jpg"
                alt="Index Super Speciality Hospital Building, Indore"
                className="w-full h-[300px] sm:h-[420px] lg:h-[490px] object-cover object-center group-hover:scale-[1.03] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/85 via-transparent to-transparent" />

              {/* Bottom Campus Badge & Virtual Tour Trigger */}
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-6 flex flex-col items-start min-[420px]:flex-row min-[420px]:items-end justify-between gap-2.5 sm:gap-3">
                <div className="bg-white/95 backdrop-blur-md rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 border border-white/40 shadow-lg max-w-[255px]">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8C001A]">
                    Near Khudel · Nemawar Road
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-[#0D1117] mt-0.5">
                    Index Super Speciality Hospital, Indore
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setTourOpen(true)}
                  className="h-11 sm:h-12 px-4 sm:px-5 rounded-full bg-[#0D1117]/90 hover:bg-[#8C001A] text-white backdrop-blur-md border border-white/20 flex items-center gap-2 text-xs font-bold shadow-lg transition-colors cursor-pointer shrink-0"
                >
                  <span className="w-6 h-6 rounded-full bg-[#C49B54] text-[#0D1117] flex items-center justify-center text-[9px]">
                    <FaPlay className="ml-0.5" />
                  </span>
                  <span>Virtual Tour</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Official Copy & Clinical Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[1px] w-6 bg-[#8C001A]" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8C001A]">
                  About Us
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0D1117] leading-[1.08] tracking-tight">
                Index Super Speciality Hospital —{" "}
                <span className="italic text-[#8C001A]">Excellence in Healthcare.</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#525B66] leading-relaxed">
              Situated in the heart of Indore, Index Super Speciality Hospital is a trusted name in advanced medical care.
              With cutting-edge technology, experienced specialists, and patient-centric services, we deliver
              comprehensive healthcare solutions—from preventive care to complex treatments—through clinical excellence
              and compassionate support.
            </p>

            {/* Clean Check List */}
            <ul className="space-y-2.5 pt-1">
              {capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-[#0D1117]">
                  <FaCheckCircle className="text-[#8C001A] text-sm mt-0.5 shrink-0" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>

            {/* 4 Architectural Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {milestones.map((item) => (
                <div
                  key={item.label}
                  className="bg-white rounded-2xl p-4 border border-black/8 shadow-2xs"
                >
                  <p className="font-serif text-2xl sm:text-3xl text-[#0D1117] tabular-nums leading-none">
                    {item.value}
                  </p>
                  <p className="text-[11px] font-medium text-[#525B66] mt-1.5 leading-snug">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Action Links */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenBooking?.("")}
                className="min-h-[46px] px-6 rounded-full bg-[#0D1117] hover:bg-[#8C001A] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <FaCalendarAlt className="text-[#C49B54] text-xs" />
                <span>Book Appointment</span>
              </button>
              <a
                href={HOSPITAL_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="min-h-[46px] px-5 rounded-full bg-white hover:bg-gray-50 border border-black/12 text-[#0D1117] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <FaMapMarkerAlt className="text-[#8C001A] text-xs" />
                <span>Directions to Campus</span>
                <FaArrowRight className="text-[10px] text-[#525B66]" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ================= VIRTUAL CAMPUS TOUR MODAL ================= */}
      <AnimatePresence>
        {tourOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Hospital Virtual Tour"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0D1117]/85 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setTourOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-black/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-4 bg-[#0D1117] text-white flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C49B54]">
                    Virtual Tour
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl">
                    Index Super Speciality Hospital, Indore
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setTourOpen(false)}
                  aria-label="Close virtual tour"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                >
                  <FaTimes className="text-sm" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 sm:p-6 bg-[#FAF8F5]">
                <div className="rounded-2xl overflow-hidden border border-black/8 bg-white">
                  <img
                    src="https://res.cloudinary.com/xnpswwjl/image/upload/v1797490527/index-hospital/official/departments/gsja1szgkz2mkgkiquv6.jpg"
                    alt="Interventional Cath Lab"
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-3.5">
                    <p className="text-xs font-bold text-[#0D1117]">Cardiac Cath Lab</p>
                    <p className="text-[11px] text-[#525B66] mt-0.5">
                      24×7 coronary angiography and interventional cardiac procedures.
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl overflow-hidden border border-black/8 bg-white">
                  <img
                    src="https://res.cloudinary.com/xnpswwjl/image/upload/v1797490572/index-hospital/official/gallery/gpqyumzcwncp52yp3944.jpg"
                    alt="Critical Care ICU"
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-3.5">
                    <p className="text-xs font-bold text-[#0D1117]">15+ Critical-Care ICU Units</p>
                    <p className="text-[11px] text-[#525B66] mt-0.5">
                      Round-the-clock intensive monitoring and trauma management.
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl overflow-hidden border border-black/8 bg-white">
                  <img
                    src="https://res.cloudinary.com/xnpswwjl/image/upload/v1797490579/index-hospital/official/hero/blmdgndoiq5dm9hsy4ta.jpg"
                    alt="MRI Radio-Diagnosis Wing"
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-3.5">
                    <p className="text-xs font-bold text-[#0D1117]">MRI & Siemens CT Imaging</p>
                    <p className="text-[11px] text-[#525B66] mt-0.5">
                      Signa Explorer MRI & CT Scan with NABL-certified labs.
                    </p>
                  </div>
                </div>
                <div className="rounded-2xl overflow-hidden border border-black/8 bg-white">
                  <img
                    src="https://res.cloudinary.com/xnpswwjl/image/upload/v1797490572/index-hospital/official/gallery/o8wlx5ycbtfs0gji7ygo.jpg"
                    alt="Dialysis Center"
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-3.5">
                    <p className="text-xs font-bold text-[#0D1117]">Modern Dialysis & Wards</p>
                    <p className="text-[11px] text-[#525B66] mt-0.5">
                      Dedicated hemodialysis bays, wards, and patient recovery rooms.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default AboutSection;
