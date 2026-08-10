import React from "react";
import { motion } from "framer-motion";
import {
  FaShieldAlt,
  FaArrowRight,
  FaAward,
  FaCheckCircle,
} from "react-icons/fa";

const AccreditationSection = () => {
  const accreditations = [
    {
      id: 1,
      title: "NABH ACCREDITED",
      fullTitle: "National Accreditation Board for Hospitals & Healthcare Providers",
      image: "/logos/image_10.webp",
      badge: "HOSPITAL QUALITY & SAFETY",
    },
    {
      id: 2,
      title: "NABL ACCREDITED",
      fullTitle: "National Accreditation Board for Testing & Calibration Laboratories",
      image: "/logos/image_15.png",
      badge: "LAB & DIAGNOSTIC ACCURACY",
    },
    {
      id: 3,
      title: "ECHS APPROVED",
      fullTitle: "Ex-Servicemen Contributory Health Scheme (Armed Forces Scheme)",
      image: "/logos/echs.jpg",
      badge: "ARMED FORCES HEALTHCARE",
    },
  ];

  return (
    <section className="w-full bg-gradient-to-b from-white via-red-50/20 to-white py-8 md:py-12 font-sans relative overflow-hidden">
      
      {/* Decorative Orbs */}
      <div className="absolute top-1/2 left-10 w-72 h-72 bg-red-100/40 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/2 right-10 w-72 h-72 bg-amber-100/30 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        
        {/* ================= COMMON PREMIUM SECTION TITLE ================= */}
        <div className="flex flex-col items-center justify-center text-center space-y-2">
          <div className="flex items-center gap-3">
            <span className="h-[1.5px] w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#A50000]" />
            <span className="inline-flex items-center gap-1.5 bg-red-50 border border-red-200/80 px-3.5 py-1 rounded-full text-[#A50000] text-[11px] font-black tracking-widest uppercase shadow-2xs">
              <FaShieldAlt className="text-xs" />
              <span>ACCREDITED BY</span>
            </span>
            <span className="h-[1.5px] w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#A50000]" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black font-serif text-gray-900 tracking-tight leading-tight uppercase">
            NATIONALLY & INTERNATIONALLY <span className="text-[#A50000]">RECOGNIZED</span>
          </h2>
        </div>

        {/* ================= 3 ACCREDITATION CARDS WITH OFFICIAL LOGOS ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white/95 backdrop-blur-xl rounded-3xl p-6 sm:p-8 shadow-xl border border-gray-200/80"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-center divide-y md:divide-y-0 md:divide-x divide-gray-100">
            {accreditations.map((item, idx) => (
              <motion.div
                key={item.id}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className={`flex flex-col items-center text-center space-y-4 ${
                  idx > 0 ? "md:pl-6 pt-6 md:pt-0" : ""
                }`}
              >
                {/* Category Badge */}
                <span className="text-[9px] font-black text-amber-700 bg-amber-50 border border-amber-200 px-3 py-0.5 rounded-full uppercase tracking-wider">
                  {item.badge}
                </span>

                {/* Large Official Logo Image */}
                <div className="h-24 sm:h-28 lg:h-32 flex items-center justify-center p-2 w-full">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-full max-w-full object-contain drop-shadow-md hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Title & Description */}
                <div className="space-y-1">
                  <h3 className="font-extrabold text-gray-900 text-base lg:text-lg tracking-wide hover:text-[#A50000] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-500 font-medium leading-snug max-w-xs mx-auto">
                    {item.fullTitle}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ================= RED CTA BUTTON ================= */}
        <div className="text-center pt-1">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#about-us"
            className="inline-flex items-center gap-2 bg-[#A50000] hover:bg-[#800000] text-white font-extrabold text-xs sm:text-sm px-7 py-3 rounded-full shadow-lg hover:shadow-xl transition-all border border-red-700/30 uppercase tracking-wider cursor-pointer"
          >
            <span>Know More About Us</span>
            <FaArrowRight className="text-amber-300 text-xs" />
          </motion.a>
        </div>

      </div>
    </section>
  );
};

export default AccreditationSection;
