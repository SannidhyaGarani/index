import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import { motion } from "framer-motion";
import {
  FaCalendarAlt,
  FaPhoneAlt,
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
  FaStethoscope,
  FaAmbulance,
  FaMicroscope,
} from "react-icons/fa";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { HERO_SLIDES, HOSPITAL_INFO } from "../../../data/hospitalData";

const Hero = ({ onOpenBooking }) => {
  const [activeIndex, setActiveIndex] = useState(0);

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

  const currentSlide = HERO_SLIDES[activeIndex] || HERO_SLIDES[0];

  return (
    <section className="relative w-full bg-[#0D1117] font-sans overflow-hidden">
      {/* ================= CINEMATIC HERO SLIDER ================= */}
      <div className="relative">
        <Swiper
          modules={[Autoplay, EffectFade, Navigation, Pagination]}
          effect="fade"
          speed={950}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          loop={true}
          pagination={{ clickable: true, el: ".hero-editorial-pagination" }}
          navigation={{ nextEl: ".hero-next-btn", prevEl: ".hero-prev-btn" }}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          className="w-full h-[490px] sm:h-[560px] lg:h-[640px]"
        >
          {HERO_SLIDES.map((slide, idx) => (
            <SwiperSlide key={slide.id}>
              <div className="relative w-full h-full flex items-end lg:items-center">
                {/* Architectural / Clinical Background Image with gentle scale */}
                <img
                  src={slide.image}
                  alt={slide.kicker}
                  className={`absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[6500ms] ease-out ${
                    activeIndex === idx ? "scale-105" : "scale-100"
                  }`}
                />

                {/* Multi-layered editorial scrim for crisp contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-[#0D1117]/65 to-[#0D1117]/25 lg:bg-gradient-to-r lg:from-[#0D1117]/95 lg:via-[#0D1117]/65 lg:to-[#0D1117]/20" />

                {/* Content Container */}
                <div className="relative z-10 max-w-[1400px] mx-auto w-full px-4 sm:px-6 xl:px-8 pb-11 sm:pb-14 lg:pb-0">
                  <div className="max-w-2xl space-y-3 min-[375px]:space-y-4 sm:space-y-5">
                    {/* Kicker */}
                    <motion.div
                      key={`kicker-${activeIndex}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45 }}
                      className="inline-flex items-center gap-2 sm:gap-2.5"
                    >
                      <span className="h-[1px] w-4 sm:w-6 bg-[#C49B54]" />
                      <span className="text-[10px] min-[375px]:text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#C49B54]">
                        {slide.kicker}
                      </span>
                    </motion.div>

                    {/* Editorial Display Headline */}
                    <motion.h1
                      key={`title-${activeIndex}`}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.55, delay: 0.06 }}
                      className="font-serif text-[30px] min-[375px]:text-[35px] leading-[1.06] sm:text-5xl lg:text-[64px] text-white tracking-tight"
                    >
                      {slide.headline}{" "}
                      <span className="italic text-[#E2C285] font-normal block sm:inline">
                        {slide.italicAccent}
                      </span>
                    </motion.h1>

                    {/* Concise Copy */}
                    <motion.p
                      key={`desc-${activeIndex}`}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.55, delay: 0.12 }}
                      className="text-xs sm:text-sm lg:text-base text-white/85 leading-relaxed max-w-xl line-clamp-3 sm:line-clamp-none"
                    >
                      {slide.description}
                    </motion.p>

                    {/* Action Row */}
                    <motion.div
                      key={`cta-${activeIndex}`}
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
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Mobile Slide Indicators (< lg) */}
        <div className="lg:hidden absolute bottom-3 left-4 right-4 z-20 flex items-center justify-center pointer-events-none">
          <div className="hero-editorial-pagination flex items-center gap-2 pointer-events-auto" />
        </div>

        {/* Desktop Floating Glass Metric & Controls Bar */}
        <div className="hidden lg:flex items-center justify-between max-w-[1400px] mx-auto px-6 xl:px-8 absolute bottom-7 left-0 right-0 z-20 pointer-events-none">
          {/* Pagination Dots */}
          <div className="hero-editorial-pagination flex items-center gap-2 pointer-events-auto" />

          {/* Live Slide Metric + Prev/Next */}
          <div className="flex items-center gap-4 pointer-events-auto">
            <div className="bg-[#0D1117]/75 backdrop-blur-xl border border-white/15 rounded-2xl px-5 py-3 flex items-center gap-6 text-white">
              <div>
                <p className="font-serif text-2xl leading-none text-[#E2C285] tabular-nums">
                  {currentSlide.metric.value}
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-white/65 mt-1">
                  {currentSlide.metric.label}
                </p>
              </div>
              <div className="h-7 w-[1px] bg-white/15" />
              <div>
                <p className="font-serif text-2xl leading-none text-white tabular-nums">
                  {currentSlide.secondaryMetric.value}
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-white/65 mt-1">
                  {currentSlide.secondaryMetric.label}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous slide"
                className="hero-prev-btn w-11 h-11 rounded-full bg-white/10 hover:bg-white hover:text-[#0D1117] text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-all cursor-pointer"
              >
                <FaChevronLeft className="text-xs" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                className="hero-next-btn w-11 h-11 rounded-full bg-white/10 hover:bg-white hover:text-[#0D1117] text-white border border-white/20 backdrop-blur-md flex items-center justify-center transition-all cursor-pointer"
              >
                <FaChevronRight className="text-xs" />
              </button>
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

      <style>{`
        .hero-editorial-pagination .swiper-pagination-bullet {
          width: 24px;
          height: 3px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.35);
          opacity: 1;
          transition: all 0.3s ease;
          margin: 0 !important;
        }
        .hero-editorial-pagination .swiper-pagination-bullet-active {
          width: 44px;
          background: #C49B54;
        }
      `}</style>
    </section>
  );
};

export default Hero;
