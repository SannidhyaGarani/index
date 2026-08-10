import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import { motion, AnimatePresence } from "framer-motion";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

import {
  FaCalendarAlt,
  FaPhoneAlt,
  FaUserMd,
  FaShieldAlt,
  FaStethoscope,
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = [
    {
      id: 1,
      image: "/hero/hero1.png",
      badge: "NABH ACCREDITED SUPER SPECIALITY HOSPITAL",
      title: "Advanced Medical Expertise, Compassionate Care",
      highlight: "In Indore",
      subtitle:
        "Index Super Speciality Hospital features 1000+ beds, 50+ medical specialties, and state-of-the-art ICU trauma units available 24 hours a day.",
      stats: [
        { count: "1000+", label: "Hospital Beds" },
        { count: "50+", label: "Specialties" },
        { count: "200+", label: "Specialist Doctors" },
        { count: "24x7", label: "Emergency Care" },
      ],
      primaryCta: { text: "Book Appointment", href: "#book-appointment", icon: <FaCalendarAlt /> },
      secondaryCta: { text: "Explore Specialties", href: "#departments", icon: <FaArrowRight /> },
    },
    {
      id: 2,
      image: "/hero/hero2.png",
      badge: "EXPERT MEDICAL TEAM & SPECIALISTS",
      title: "World-Class Doctors & Surgical Specialists",
      highlight: "For Your Health",
      subtitle:
        "Our team of 200+ top-rated physicians and surgeons deliver comprehensive healthcare using global treatment protocols.",
      stats: [
        { count: "200+", label: "Expert Doctors" },
        { count: "25+", label: "Super Specialties" },
        { count: "99%", label: "Patient Satisfaction" },
        { count: "24x7", label: "Consultation" },
      ],
      primaryCta: { text: "Find Doctor", href: "#doctors", icon: <FaUserMd /> },
      secondaryCta: { text: "View Departments", href: "#departments", icon: <FaArrowRight /> },
    },
    {
      id: 3,
      image: "/hero/hero3.png",
      badge: "24/7 CRITICAL & EMERGENCY TRAUMA CARE",
      title: "Rapid Emergency & Advanced Cardiac Care",
      highlight: "Center",
      subtitle:
        "Instant ICU response, modern Cath Labs, and expert cardiologists equipped for critical care when every second matters.",
      stats: [
        { count: "24/7", label: "Cath Lab Ready" },
        { count: "100+", label: "ICU Beds" },
        { count: "< 15m", label: "Trauma Response" },
        { count: "100%", label: "Dedicated Care" },
      ],
      primaryCta: { text: "Call Emergency: 0731-X00000XX", href: "tel:07311000000", icon: <FaPhoneAlt /> },
      secondaryCta: { text: "Emergency Facilities", href: "#facilities", icon: <FaArrowRight /> },
    },
    {
      id: 4,
      image: "/hero/hero4.png",
      badge: "SURGICAL EXCELLENCE & ROBOTICS",
      title: "Precision Surgery with Next-Gen Technology",
      highlight: "& Expertise",
      subtitle:
        "Pioneering laparoscopic and minimally invasive surgeries in 15+ modular operation theaters for faster recovery and minimal pain.",
      stats: [
        { count: "15+", label: "Modular OTs" },
        { count: "10k+", label: "Successful Surgeries" },
        { count: "Fast", label: "Patient Recovery" },
        { count: "Modern", label: "Robotic Tech" },
      ],
      primaryCta: { text: "Consult Specialist", href: "#doctors", icon: <FaStethoscope /> },
      secondaryCta: { text: "Surgical Departments", href: "#departments", icon: <FaArrowRight /> },
    },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-gray-950 font-sans">
      {/* ================= HERO SWIPER SLIDER WITH FRAMER MOTION ANIMATIONS ================= */}
      <Swiper
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        effect="fade"
        speed={900}
        autoplay={{
          delay: 5500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          el: ".custom-swiper-pagination",
        }}
        navigation={{
          nextEl: ".custom-swiper-next",
          prevEl: ".custom-swiper-prev",
        }}
        loop={true}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        className="w-full min-h-[480px] md:min-h-[520px] lg:min-h-[550px] hero-swiper"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={slide.id}>
            <div className="w-full min-h-[480px] md:min-h-[520px] lg:min-h-[550px] relative flex items-center justify-center py-10 md:py-14 overflow-hidden">
              
              {/* Background Hero Image with Zoom effect */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
                style={{ backgroundImage: `url(${slide.image})` }}
              />

              {/* Lighter Gradient Overlay for Crisp Image & Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-black/35" />

              {/* Slide Content Grid */}
              <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* Left Animated Text Column */}
                <div className="lg:col-span-7 text-white space-y-3 md:space-y-4 text-center lg:text-left">
                  
                  {/* Accreditation Badge */}
                  <AnimatePresence mode="wait">
                    {activeIndex === index && (
                      <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-400/40 px-3.5 py-1.5 rounded-full text-amber-300 text-[11px] font-black tracking-widest uppercase shadow-md backdrop-blur-md"
                      >
                        <FaShieldAlt className="text-amber-300 text-[10px]" />
                        <span>{slide.badge}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Animated Headline */}
                  <AnimatePresence mode="wait">
                    {activeIndex === index && (
                      <motion.h2
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black font-serif leading-tight tracking-tight text-white drop-shadow-lg"
                      >
                        {slide.title}{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-200 to-amber-400">
                          {slide.highlight}
                        </span>
                      </motion.h2>
                    )}
                  </AnimatePresence>

                  {/* Animated Subtitle Paragraph */}
                  <AnimatePresence mode="wait">
                    {activeIndex === index && (
                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-xs sm:text-sm md:text-base text-gray-200 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0 drop-shadow"
                      >
                        {slide.subtitle}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  {/* Animated Action Buttons */}
                  <AnimatePresence mode="wait">
                    {activeIndex === index && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2"
                      >
                        <motion.a
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          href={slide.primaryCta.href}
                          className="flex items-center gap-2.5 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-gray-950 font-black text-xs px-6 py-3 rounded-xl shadow-xl border border-amber-200 uppercase tracking-wider cursor-pointer"
                        >
                          <span className="text-[#8E0000] text-sm">{slide.primaryCta.icon}</span>
                          <span>{slide.primaryCta.text}</span>
                        </motion.a>

                        <motion.a
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          href={slide.secondaryCta.href}
                          className="flex items-center gap-2 bg-white/15 hover:bg-white/25 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-md backdrop-blur-md border border-white/30 hover:border-white/50 transition-all cursor-pointer"
                        >
                          <span>{slide.secondaryCta.text}</span>
                          <span className="text-[10px]">{slide.secondaryCta.icon}</span>
                        </motion.a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Right Column: Animated Stats Cards */}
                <div className="lg:col-span-5 hidden sm:grid grid-cols-2 gap-3 max-w-md mx-auto lg:max-w-none w-full">
                  {slide.stats.map((stat, idx) => (
                    <AnimatePresence key={idx} mode="wait">
                      {activeIndex === index && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.4, delay: 0.2 + idx * 0.1 }}
                          whileHover={{ scale: 1.04, borderColor: "rgba(252, 211, 77, 0.6)" }}
                          className="bg-black/40 backdrop-blur-md border border-white/20 p-4 rounded-2xl text-center shadow-xl group cursor-default"
                        >
                          <span className="block text-2xl md:text-3xl font-black font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-100 group-hover:scale-105 transition-transform">
                            {stat.count}
                          </span>
                          <span className="block text-[11px] font-bold text-gray-200 mt-1 uppercase tracking-wider">
                            {stat.label}
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  ))}
                </div>

              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* ================= ULTRA-LUXURY CUSTOM NAVIGATION BUTTONS ================= */}
      <div className="absolute bottom-5 right-6 md:right-12 z-20 flex items-center gap-3">
        {/* Custom Previous Button */}
        <motion.button
          whileHover={{ scale: 1.1, backgroundColor: "#fcd34d", color: "#09090b" }}
          whileTap={{ scale: 0.9 }}
          aria-label="Previous Slide"
          className="custom-swiper-prev w-10 h-10 rounded-full bg-black/60 backdrop-blur-md text-amber-300 border border-amber-400/40 flex items-center justify-center shadow-xl transition-all cursor-pointer"
        >
          <FaChevronLeft className="text-sm" />
        </motion.button>

        {/* Custom Next Button */}
        <motion.button
          whileHover={{ scale: 1.1, backgroundColor: "#fcd34d", color: "#09090b" }}
          whileTap={{ scale: 0.9 }}
          aria-label="Next Slide"
          className="custom-swiper-next w-10 h-10 rounded-full bg-black/60 backdrop-blur-md text-amber-300 border border-amber-400/40 flex items-center justify-center shadow-xl transition-all cursor-pointer"
        >
          <FaChevronRight className="text-sm" />
        </motion.button>
      </div>

      {/* Custom Pagination Indicator Pill container */}
      <div className="absolute bottom-6 left-6 md:left-12 z-20 flex items-center">
        <div className="custom-swiper-pagination flex items-center gap-2" />
      </div>

      {/* Custom Swiper Pagination CSS Overrides */}
      <style>{`
        .custom-swiper-pagination .swiper-pagination-bullet {
          background: #ffffff;
          opacity: 0.4;
          width: 8px;
          height: 8px;
          margin: 0 3px !important;
          transition: all 0.3s ease;
          border-radius: 50%;
        }
        .custom-swiper-pagination .swiper-pagination-bullet-active {
          background: #fcd34d;
          opacity: 1;
          width: 26px;
          border-radius: 6px;
          box-shadow: 0 0 10px rgba(252, 211, 77, 0.6);
        }
      `}</style>
    </section>
  );
};

export default Hero;
