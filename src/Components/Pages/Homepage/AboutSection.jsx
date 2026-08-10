import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaHospital,
  FaHeart,
  FaUserCheck,
  FaMicrochip,
  FaUserMd,
  FaHandHoldingHeart,
  FaAward,
  FaBed,
  FaUsers,
  FaPlay,
  FaStar,
  FaCrown,
  FaTimes,
  FaCheckCircle,
} from "react-icons/fa";

const AboutSection = () => {
  const [videoOpen, setVideoOpen] = useState(false);

  const features = [
    {
      id: 1,
      title: "Patient First Approach",
      subtitle: "Personalized compassionate care centered around patient comfort.",
      icon: <FaUserCheck className="text-[#A50000] text-2xl" />,
    },
    {
      id: 2,
      title: "Advanced Technology",
      icon: <FaMicrochip className="text-[#A50000] text-2xl" />,
      subtitle: "3T MRI, 128-Slice CT & modular robotic operation theaters.",
    },
    {
      id: 3,
      title: "Expert Specialists",
      icon: <FaUserMd className="text-[#A50000] text-2xl" />,
      subtitle: "200+ top-tier senior consultants across 50+ medical domains.",
    },
    {
      id: 4,
      title: "Compassionate Care",
      icon: <FaHandHoldingHeart className="text-[#A50000] text-2xl" />,
      subtitle: "Round-the-clock dedicated nursing & emergency trauma support.",
    },
  ];

  const stats = [
    {
      id: 1,
      icon: <FaAward className="text-2xl text-amber-300" />,
      number: "15+",
      label: "Years of Excellence",
    },
    {
      id: 2,
      icon: <FaUserMd className="text-2xl text-amber-300" />,
      number: "200+",
      label: "Expert Consultants",
    },
    {
      id: 3,
      icon: <FaBed className="text-2xl text-amber-300" />,
      number: "500+",
      label: "Super Speciality Beds",
    },
    {
      id: 4,
      icon: <FaUsers className="text-2xl text-amber-300" />,
      number: "2L+",
      label: "Happy Patients Treated",
    },
  ];

  return (
    <section className="w-full bg-gradient-to-b from-white via-gray-50/50 to-white py-8 md:py-12 font-sans relative overflow-hidden">
      
      {/* Decorative Orbs */}
      <div className="absolute top-10 -left-20 w-80 h-80 bg-red-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-20 w-80 h-80 bg-amber-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        
        {/* ================= COMMON PREMIUM SECTION TITLE ================= */}
        <div className="flex flex-col items-center justify-center text-center space-y-2">
          <div className="flex items-center gap-3">
            <span className="h-[1.5px] w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#A50000]" />
            <span className="inline-flex items-center gap-1.5 bg-red-50 border border-red-200/80 px-3.5 py-1 rounded-full text-[#A50000] text-[11px] font-black tracking-widest uppercase shadow-2xs">
              <FaHospital className="text-xs" />
              <span>ABOUT US</span>
            </span>
            <span className="h-[1.5px] w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#A50000]" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black font-serif text-gray-900 tracking-tight leading-tight uppercase">
            WELCOME TO <span className="text-[#A50000]">INDEX HOSPITAL</span>
          </h2>
        </div>

        {/* ================= MAIN 2-COLUMN GRID ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* LEFT COLUMN: Content & 4 Interactive Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-5"
          >
            {/* Headline */}
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black font-serif text-gray-900 leading-tight tracking-tight">
              Excellence in Healthcare. <br />
              Every <span className="text-[#A50000] relative inline-block">
                Life
                <span className="absolute bottom-1 left-0 w-full h-1 bg-red-200/60 -z-10 rounded" />
              </span> Matters.
            </h3>

            {/* Heart Divider Line */}
            <div className="flex items-center gap-3">
              <span className="h-[1.5px] w-16 bg-red-300" />
              <FaHeart className="text-[#A50000] text-xs animate-pulse" />
              <span className="h-[1.5px] w-32 bg-gradient-to-r from-red-200 to-transparent" />
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              Index Super Speciality Hospital, Indore is a premier center for advanced medical care.
              Equipped with state-of-the-art technology, 1000+ beds, 15+ modular operation theaters, and a team of 200+ senior consultants, we deliver patient-centric care with compassion, precision, and integrity.
            </p>

            {/* 4 Feature Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              {features.map((feature, idx) => (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 * idx }}
                  whileHover={{ y: -5, boxShadow: "0 15px 20px -5px rgba(165, 0, 0, 0.1)" }}
                  className="bg-white p-3.5 rounded-2xl border border-gray-200/80 shadow-sm hover:border-red-300 transition-all flex items-start gap-3 group cursor-default"
                >
                  <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center shrink-0 border border-red-100 group-hover:bg-[#A50000] group-hover:text-white transition-all shadow-xs">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-gray-900 group-hover:text-[#A50000] transition-colors leading-tight">
                      {feature.title}
                    </h4>
                    <p className="text-[10px] text-gray-500 font-normal mt-0.5 leading-snug">
                      {feature.subtitle}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Hospital Building Photo & Floating Crown Badge */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl lg:rounded-[32px] overflow-hidden shadow-xl border-4 border-white ring-1 ring-gray-200 group">
              <img
                src="/images/image_51.jpg"
                alt="Index Super Speciality Hospital Building Aerial View"
                className="w-full h-[340px] sm:h-[420px] lg:h-[440px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

              {/* Floating Crown Badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute top-4 right-4 bg-gradient-to-b from-[#A50000] via-[#850000] to-[#600000] text-white p-3.5 sm:p-4 rounded-2xl shadow-2xl border border-amber-400/40 max-w-[150px] text-center backdrop-blur-md"
              >
                <div className="flex justify-center text-amber-300 text-2xl mb-1">
                  <FaCrown />
                </div>
                <div className="flex justify-center gap-1 text-amber-300 text-[10px] mb-1">
                  <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                </div>
                <p className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider leading-tight text-white">
                  INDORE'S TRUSTED HEALTHCARE DESTINATION
                </p>
              </motion.div>

              {/* Bottom Label */}
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl shadow-lg border border-white/40 flex items-center gap-2">
                <FaCheckCircle className="text-[#A50000] text-xs" />
                <span className="text-[11px] font-extrabold text-gray-900">
                  State-of-the-Art Medical Campus
                </span>
              </div>
            </div>
          </motion.div>

        </div>

        {/* ================= BOTTOM STATS BANNER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-[#7A0000] via-[#9E0000] to-[#680000] rounded-2xl p-5 md:p-6 text-white shadow-xl border border-red-700/40 relative overflow-hidden"
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 relative z-10">
            {/* 4 Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 w-full lg:w-auto flex-1 divide-x-0 sm:divide-x divide-white/15">
              {stats.map((stat, idx) => (
                <div
                  key={stat.id}
                  className={`flex items-center gap-3 ${idx > 0 ? "sm:pl-6" : ""}`}
                >
                  <div className="p-2.5 bg-white/10 rounded-xl backdrop-blur-sm shrink-0 border border-white/20">
                    {stat.icon}
                  </div>
                  <div>
                    <span className="block text-2xl sm:text-3xl font-black font-serif tracking-tight text-white">
                      {stat.number}
                    </span>
                    <span className="block text-[11px] font-bold text-gray-200 tracking-wide mt-0.5">
                      {stat.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Watch Story Button */}
            <div className="w-full lg:w-auto shrink-0 border-t lg:border-t-0 lg:border-l border-white/15 pt-3 lg:pt-0 lg:pl-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setVideoOpen(true)}
                className="w-full sm:w-auto bg-white hover:bg-amber-300 text-gray-900 rounded-xl px-5 py-3 flex items-center justify-center gap-3 shadow-lg transition-all cursor-pointer group"
              >
                <div className="w-9 h-9 rounded-full bg-red-50 text-[#A50000] flex items-center justify-center text-xs shadow-inner group-hover:bg-[#A50000] group-hover:text-white transition-colors">
                  <FaPlay className="ml-0.5 text-[10px]" />
                </div>
                <div className="text-left">
                  <span className="block font-black text-xs text-gray-900 group-hover:text-gray-950">
                    Watch Our Story
                  </span>
                  <span className="block text-[10px] font-medium text-gray-500 group-hover:text-gray-800">
                    See how we care for patients
                  </span>
                </div>
              </motion.button>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {videoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setVideoOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-gray-900 w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border border-gray-700 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-gray-950 px-6 py-4 flex items-center justify-between border-b border-gray-800">
                <h3 className="text-white font-serif font-extrabold text-sm">
                  Index Hospital — Delivering Healthcare Excellence
                </h3>
                <button
                  onClick={() => setVideoOpen(false)}
                  className="text-gray-400 hover:text-white text-lg p-1 rounded-full hover:bg-gray-800 transition-colors"
                >
                  <FaTimes />
                </button>
              </div>
              <div className="relative aspect-video bg-black flex items-center justify-center">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                  title="Index Hospital Story"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default AboutSection;
