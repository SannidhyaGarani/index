import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaHeart,
  FaShieldAlt,
  FaUsers,
  FaCalendarAlt,
  FaArrowRight,
  FaAmbulance,
  FaUserMd,
  FaProcedures,
  FaCheckCircle,
} from "react-icons/fa";

const PhilosophySection = () => {
  const [activeTab, setActiveTab] = useState("Excellence");

  const values = [
    {
      name: "Excellence",
      desc: "We strive for clinical excellence by using advanced medical technology, evidence-based treatment protocols, and multidisciplinary teamwork to ensure superior patient outcomes.",
    },
    {
      name: "Community",
      desc: "We are deeply committed to serving society through accessible healthcare, free medical camps, rural health initiatives, and community wellness programs.",
    },
    {
      name: "Integrity",
      desc: "Ethical practice and absolute transparency guide every diagnosis and treatment plan, building lifelong trust with patients and their families.",
    },
  ];

  const stats = [
    { label: "24x7", title: "Emergency Care", icon: <FaAmbulance className="text-[#A50000] text-xl" /> },
    { label: "100+", title: "Specialist Doctors", icon: <FaUserMd className="text-[#A50000] text-xl" /> },
    { label: "15+", title: "Modular ICU Units", icon: <FaProcedures className="text-[#A50000] text-xl" /> },
  ];

  return (
    <section className="w-full bg-gradient-to-b from-white via-gray-50/50 to-white py-12 md:py-16 font-sans relative overflow-hidden">
      
      {/* Background Lighting Orbs */}
      <div className="absolute top-10 left-10 w-80 h-80 bg-red-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-amber-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* ================= COMMON PREMIUM SECTION HEADER ================= */}
        <div className="flex flex-col items-center justify-center text-center space-y-2">
          <div className="flex items-center gap-3">
            <span className="h-[1.5px] w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#A50000]" />
            <span className="inline-flex items-center gap-1.5 bg-red-50 border border-red-200/80 px-3.5 py-1 rounded-full text-[#A50000] text-[11px] font-black tracking-widest uppercase shadow-2xs">
              <FaHeart className="text-xs" />
              <span>INDEX SUPER SPECIALITY HOSPITAL</span>
            </span>
            <span className="h-[1.5px] w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#A50000]" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black font-serif text-gray-900 tracking-tight leading-tight uppercase">
            OUR <span className="text-[#A50000]">PHILOSOPHY</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 font-medium max-w-xl mx-auto leading-relaxed">
            Rooted in compassionate care, ethical medical practice, and continuous innovation for healing with dignity and excellence.
          </p>
        </div>

        {/* ================= MAIN 2-COLUMN GRID ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* LEFT COLUMN: Values & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Main Headline */}
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black font-serif text-gray-900 leading-tight tracking-tight">
              Healing with Trust, Dignity & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A50000] via-[#C00000] to-[#800000]">
                Uncompromising Excellence
              </span>
            </h3>

            {/* Description */}
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              At Index Super Speciality Hospital, our philosophy centers on total patient wellness. We integrate state-of-the-art medical technology with human empathy, delivering ethical treatments tailored to every individual.
            </p>

            {/* Interactive Core Values Tabs */}
            <div className="space-y-4 pt-1">
              <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
                {values.map((v) => (
                  <button
                    key={v.name}
                    onClick={() => setActiveTab(v.name)}
                    className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                      activeTab === v.name
                        ? "bg-[#A50000] text-white shadow-md"
                        : "bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-[#A50000]"
                    }`}
                  >
                    {v.name}
                  </button>
                ))}
              </div>

              {/* Active Tab Content */}
              <div className="bg-white p-4 rounded-2xl border border-gray-200/80 shadow-sm min-h-[90px] flex items-center">
                <p className="text-xs text-gray-700 leading-relaxed font-medium">
                  {values.find((v) => v.name === activeTab)?.desc}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#book-appointment"
                className="flex items-center gap-2 bg-gradient-to-r from-[#A50000] to-[#C00000] text-white font-extrabold text-xs px-6 py-3 rounded-xl shadow-lg border border-red-400/30 uppercase tracking-wider"
              >
                <FaCalendarAlt className="text-amber-300" />
                <span>Book Appointment</span>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#departments"
                className="flex items-center gap-2 bg-white hover:bg-red-50 text-gray-800 hover:text-[#A50000] font-extrabold text-xs px-6 py-3 rounded-xl shadow-sm border border-gray-200 transition-all"
              >
                <span>Explore Departments</span>
                <FaArrowRight className="text-[10px]" />
              </motion.a>
            </div>

          </motion.div>

          {/* RIGHT COLUMN: Glass Image Placeholder Frame & Key Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Blank Image Placeholder Frame */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-red-900 via-[#800000] to-gray-900 border-4 border-white shadow-2xl h-[280px] sm:h-[320px] flex items-center justify-center p-6 text-center group">
              <div className="absolute inset-0 bg-black/30 pointer-events-none" />
              <div className="relative z-10 text-white space-y-3 max-w-md">
                <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mx-auto text-amber-300 text-3xl shadow-inner group-hover:scale-110 transition-transform">
                  <FaShieldAlt />
                </div>
                <h4 className="font-serif font-black text-xl text-white">
                  State-of-the-Art Medical Facility
                </h4>
                <p className="text-xs text-amber-200 font-medium">
                  Continuous innovation in clinical excellence & surgical care
                </p>
              </div>
            </div>

            {/* 3 Key Stats Row */}
            <div className="grid grid-cols-3 gap-3">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-white p-3.5 rounded-2xl border border-gray-200/80 shadow-sm text-center flex flex-col items-center justify-center space-y-1 hover:border-red-200 transition-all"
                >
                  <div className="w-9 h-9 rounded-xl bg-red-50 flex items-center justify-center mb-1">
                    {stat.icon}
                  </div>
                  <span className="text-xl font-black font-serif text-gray-900">
                    {stat.label}
                  </span>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">
                    {stat.title}
                  </span>
                </div>
              ))}
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default PhilosophySection;
