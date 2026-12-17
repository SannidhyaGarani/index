// Homepage hero section displaying a full-screen background video with fallback campus imagery while loading.
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaCalendarAlt,
  FaPhoneAlt,
  FaArrowRight,
  FaStethoscope,
  FaAmbulance,
  FaMicroscope,
} from "react-icons/fa";
import { HERO_MEDIA, HOSPITAL_INFO } from "../../../data/hospitalData";

const Hero = ({ onOpenBooking }) => {
  const [videoReady, setVideoReady] = useState(false);

  const mobileQuickActions = [
    {
      label: "Book OPD",
      sub: "Same-day slots",
      icon: <FaCalendarAlt />,
      onClick: () => onOpenBooking?.(""),
      accent: true,
    },
    {
      label: "24×7 Trauma",
      sub: HOSPITAL_INFO.emergencyDisplay,
      icon: <FaAmbulance />,
      href: HOSPITAL_INFO.emergencyTel,
    },
    {
      label: "Specialties",
      sub: "50+ Departments",
      icon: <FaStethoscope />,
      href: "#departments",
    },
    {
      label: "3T MRI & Lab",
      sub: "NABL Accredited",
      icon: <FaMicroscope />,
      href: "#gallery",
    },
  ];

  return (
    <section className="relative w-full bg-[#0D1117] font-sans overflow-hidden">
      {/* ================= FULL-SCREEN HERO VIDEO WITH FALLBACK IMAGE ================= */}
      <div className="relative w-full min-h-[540px] h-[78svh] sm:h-[82svh] lg:h-[calc(100vh-104px)] lg:min-h-[620px] flex items-end lg:items-center">
        {/* Fallback slide image shown immediately while video buffers or if video fails */}
        <img
          src={HERO_MEDIA.fallbackImage}
          alt="Index Super Speciality Hospital Campus"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Full-screen hero video */}
        <video
          src={HERO_MEDIA.videoUrl}
          poster={HERO_MEDIA.fallbackImage}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => setVideoReady(true)}
          onPlaying={() => setVideoReady(true)}
          onError={() => setVideoReady(false)}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Multi-layered editorial scrim for crisp contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-[#0D1117]/65 to-[#0D1117]/25 lg:bg-gradient-to-r lg:from-[#0D1117]/92 lg:via-[#0D1117]/58 lg:to-[#0D1117]/20" />

        {/* Content Container */}
        <div className="relative z-10 max-w-[1400px] mx-auto w-full px-4 sm:px-6 xl:px-8 pb-10 sm:pb-14 lg:pb-0">
          <div className="max-w-2xl space-y-3 min-[375px]:space-y-4 sm:space-y-5">
            {/* Kicker */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 sm:gap-2.5"
            >
              <span className="h-[1px] w-4 sm:w-6 bg-[#C49B54]" />
              <span className="text-[10px] min-[375px]:text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#C49B54]">
                {HERO_MEDIA.kicker}
              </span>
            </motion.div>

            {/* Editorial Display Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06 }}
              className="font-serif text-[30px] min-[375px]:text-[35px] leading-[1.06] sm:text-5xl lg:text-[64px] text-white tracking-tight"
            >
              {HERO_MEDIA.headline}{" "}
              <span className="italic text-[#E2C285] font-normal block sm:inline">
                {HERO_MEDIA.italicAccent}
              </span>
            </motion.h1>

            {/* Concise Copy */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="text-xs sm:text-sm lg:text-base text-white/85 leading-relaxed max-w-xl line-clamp-3 sm:line-clamp-none"
            >
              {HERO_MEDIA.description}
            </motion.p>

            {/* Action Row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1"
            >
              <button
                type="button"
                onClick={() => onOpenBooking?.("")}
                className="min-h-[44px] sm:min-h-[46px] px-5 sm:px-6 rounded-full bg-[#8C001A] hover:bg-[#A60020] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 sm:gap-2.5 shadow-xl shadow-black/30 transition-all cursor-pointer"
              >
                <FaCalendarAlt className="text-[#C49B54] text-xs" />
                <span>Book Consultation</span>
                <FaArrowRight className="text-[10px]" />
              </button>

              <a
                href={HOSPITAL_INFO.emergencyTel}
                className="min-h-[44px] sm:min-h-[46px] px-4 sm:px-5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all"
              >
                <FaPhoneAlt className="text-[#C49B54] text-xs" />
                <span className="tabular-nums">24×7: {HOSPITAL_INFO.emergencyDisplay}</span>
              </a>
            </motion.div>
          </div>
        </div>

        {/* Desktop Floating Glass Metric Card */}
        <div className="hidden lg:flex items-center justify-end max-w-[1400px] mx-auto px-6 xl:px-8 absolute bottom-7 left-0 right-0 z-20 pointer-events-none">
          <div className="bg-[#0D1117]/75 backdrop-blur-xl border border-white/15 rounded-2xl px-5 py-3 flex items-center gap-6 text-white pointer-events-auto">
            <div>
              <p className="font-serif text-2xl leading-none text-[#E2C285] tabular-nums">
                {HERO_MEDIA.metric.value}
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-white/65 mt-1">
                {HERO_MEDIA.metric.label}
              </p>
            </div>
            <div className="h-7 w-[1px] bg-white/15" />
            <div>
              <p className="font-serif text-2xl leading-none text-white tabular-nums">
                {HERO_MEDIA.secondaryMetric.value}
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-white/65 mt-1">
                {HERO_MEDIA.secondaryMetric.label}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MOBILE-FIRST INSTANT CARE TRIAGE BAR (< lg) ================= */}
      <div className="lg:hidden bg-[#FAF8F5] px-3 min-[375px]:px-4 pt-3.5 pb-2">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 min-[375px]:gap-2.5">
          {mobileQuickActions.map((item) =>
            item.onClick ? (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                className="p-3 min-[375px]:p-3.5 rounded-2xl bg-[#8C001A] text-white text-left flex items-center gap-2.5 min-[375px]:gap-3 shadow-md shadow-[#8C001A]/15 active:scale-[0.98] transition-transform cursor-pointer"
              >
                <div className="w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 rounded-xl bg-white/15 text-[#E2C285] flex items-center justify-center text-xs min-[375px]:text-sm shrink-0">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] min-[375px]:text-xs font-bold leading-tight">{item.label}</p>
                  <p className="text-[10px] text-white/75 truncate mt-0.5">{item.sub}</p>
                </div>
              </button>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="p-3 min-[375px]:p-3.5 rounded-2xl bg-white border border-black/8 text-[#0D1117] text-left flex items-center gap-2.5 min-[375px]:gap-3 shadow-2xs active:scale-[0.98] transition-transform"
              >
                <div className="w-8 h-8 min-[375px]:w-9 min-[375px]:h-9 rounded-xl bg-[#FAF8F5] border border-black/6 text-[#8C001A] flex items-center justify-center text-xs min-[375px]:text-sm shrink-0">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] min-[375px]:text-xs font-bold leading-tight">{item.label}</p>
                  <p className="text-[10px] text-[#525B66] truncate mt-0.5 tabular-nums">{item.sub}</p>
                </div>
              </a>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
