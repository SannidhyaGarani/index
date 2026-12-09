import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPhoneAlt,
  FaChevronDown,
  FaSearch,
  FaBars,
  FaTimes,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaArrowRight,
  FaShieldAlt,
  FaClock,
} from "react-icons/fa";
import { HOSPITAL_INFO, NAV_ITEMS } from "../../data/hospitalData";

const Header = ({ onOpenBooking, onOpenSearch }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDesktopMenu, setActiveDesktopMenu] = useState(null);
  const [activeMobileAccordion, setActiveMobileAccordion] = useState("departments");
  const [scrolled, setScrolled] = useState(false);
  const ticking = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 36);
          ticking.current = false;
        });
        ticking.current = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Keyboard shortcut Cmd/Ctrl + K for clinical search & Escape to close mobile menu
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenSearch?.();
      }
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setActiveDesktopMenu(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onOpenSearch]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full font-sans">
        {/* ================= DESKTOP UTILITY STRIP (Collapses Smoothly on Scroll) ================= */}
        <div
          className={`hidden lg:grid bg-[#0D1117] text-white/85 border-b border-white/10 transition-[grid-template-rows,opacity] duration-300 ease-out ${
            scrolled ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"
          }`}
        >
          <div className="overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-6 xl:px-8 h-9 flex items-center justify-between text-[11px]">
              <div className="flex items-center gap-5">
                <a
                  href={HOSPITAL_INFO.emergencyTel}
                  className="inline-flex items-center gap-2 text-white font-semibold hover:text-[#C49B54] transition-colors"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E11D48] opacity-80" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E11D48]" />
                  </span>
                  <span>24×7 Trauma & Cardiac Emergency:</span>
                  <span className="tabular-nums font-bold text-[#C49B54]">{HOSPITAL_INFO.emergencyDisplay}</span>
                </a>
                <span className="text-white/20">|</span>
                <span className="inline-flex items-center gap-1.5 text-white/70">
                  <FaClock className="text-[10px] text-[#C49B54]" />
                  <span>{HOSPITAL_INFO.opdHours}</span>
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5 text-white/75 font-medium">
                  <FaShieldAlt className="text-[10px] text-[#C49B54]" />
                  <span>NABH & NABL Accredited</span>
                </span>
                <span className="text-white/20">|</span>
                <a
                  href={HOSPITAL_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-white/75 hover:text-white transition-colors"
                >
                  <FaMapMarkerAlt className="text-[10px] text-[#C49B54]" />
                  <span>Nemawar Road, Indore</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ================= MAIN NAVIGATION BAR (Desktop & Mobile) ================= */}
        <div
          className={`transition-all duration-300 border-b ${
            scrolled
              ? "bg-white/95 backdrop-blur-xl border-black/10 shadow-[0_8px_30px_rgba(13,17,23,0.06)]"
              : "bg-[#FAF8F5]/95 backdrop-blur-md border-black/8"
          }`}
        >
          <div className="max-w-[1400px] mx-auto px-3 min-[375px]:px-4 sm:px-6 xl:px-8 h-16 lg:h-[74px] flex items-center justify-between gap-2 min-[375px]:gap-3 sm:gap-4">
            {/* Brand Signature */}
            <a href="#" className="flex items-center gap-2 min-[375px]:gap-2.5 sm:gap-3 group shrink-0 min-w-0">
              <div className="w-9 h-9 min-[375px]:w-10 min-[375px]:h-10 lg:w-11 lg:h-11 rounded-xl min-[375px]:rounded-2xl bg-white border border-black/8 shadow-xs flex items-center justify-center p-1 group-hover:border-[#8C001A]/35 transition-colors shrink-0">
                <img
                  src="/logos/image_3.png"
                  alt="Index Super Speciality Hospital"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex items-baseline gap-1 min-[375px]:gap-1.5">
                  <span className="font-serif text-lg min-[375px]:text-xl sm:text-2xl lg:text-[26px] tracking-tight text-[#0D1117] leading-none">
                    Index
                  </span>
                  <span className="text-[9px] min-[375px]:text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] min-[375px]:tracking-[0.22em] text-[#8C001A]">
                    Hospital
                  </span>
                </div>
                <span className="text-[9px] min-[375px]:text-[10px] text-[#525B66] font-medium tracking-wide leading-none mt-1 truncate">
                  <span className="hidden min-[375px]:inline">Super Speciality · </span>Indore
                </span>
              </div>
            </a>

            {/* Desktop Editorial Navigation */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {NAV_ITEMS.map((item) => {
                const hasDropdown = item.subItems && item.subItems.length > 0;
                const isOpen = activeDesktopMenu === item.id;
                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => hasDropdown && setActiveDesktopMenu(item.id)}
                    onMouseLeave={() => hasDropdown && setActiveDesktopMenu(null)}
                  >
                    <a
                      href={item.href}
                      aria-expanded={hasDropdown ? isOpen : undefined}
                      className={`px-2.5 xl:px-3.5 py-2 rounded-full text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                        isOpen
                          ? "bg-[#0D1117] text-white"
                          : "text-[#0D1117]/80 hover:text-[#8C001A] hover:bg-black/[0.03]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {hasDropdown && (
                        <FaChevronDown
                          className={`text-[9px] transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      )}
                    </a>

                    {/* Editorial Mega-Dropdown */}
                    <AnimatePresence>
                      {hasDropdown && isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.18 }}
                          className="absolute left-0 top-full pt-2.5 z-50"
                        >
                          <div className="w-[540px] bg-white rounded-3xl shadow-[0_24px_60px_rgba(13,17,23,0.14)] border border-black/8 p-5">
                            <div className="flex items-center justify-between pb-3 mb-3 border-b border-black/6">
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8C001A]">
                                  {item.label}
                                </p>
                                <p className="text-xs text-[#525B66] mt-0.5">{item.summary}</p>
                              </div>
                              <img
                                src={HOSPITAL_INFO.logos.university}
                                alt="Malwanchal University"
                                className="h-8 w-auto object-contain opacity-95"
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-1.5">
                              {item.subItems.map((sub) => (
                                <a
                                  key={sub.title}
                                  href={sub.href}
                                  onClick={() => setActiveDesktopMenu(null)}
                                  className="group/item p-2.5 rounded-2xl hover:bg-[#FAF8F5] transition-colors flex items-start justify-between gap-2"
                                >
                                  <div>
                                    <p className="text-xs font-bold text-[#0D1117] group-hover/item:text-[#8C001A] transition-colors">
                                      {sub.title}
                                    </p>
                                    <p className="text-[11px] text-[#525B66] leading-snug mt-0.5">
                                      {sub.desc}
                                    </p>
                                  </div>
                                  <FaArrowRight className="text-[10px] text-gray-300 group-hover/item:text-[#8C001A] mt-1 shrink-0 transition-colors" />
                                </a>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>

            {/* Desktop Right Actions */}
            <div className="hidden lg:flex items-center gap-2 xl:gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onOpenSearch}
                aria-label="Search doctors and departments"
                className="w-10 h-10 xl:w-auto xl:px-3.5 rounded-full bg-white border border-black/10 hover:border-black/25 text-[#525B66] hover:text-[#0D1117] text-xs font-medium inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <FaSearch className="text-[11px] text-[#8C001A]" />
                <span className="hidden xl:inline">Search specialties</span>
                <kbd className="hidden xl:inline-block px-1.5 py-0.5 text-[10px] font-semibold bg-[#FAF8F5] border border-black/10 rounded text-[#525B66]">
                  ⌘K
                </kbd>
              </button>

              <button
                type="button"
                onClick={() => onOpenBooking?.("")}
                className="h-10 px-4 xl:px-5 rounded-full bg-[#8C001A] hover:bg-[#5E0011] text-white text-xs font-bold inline-flex items-center gap-2 shadow-sm shadow-[#8C001A]/20 transition-all cursor-pointer whitespace-nowrap"
              >
                <FaCalendarAlt className="text-[11px] text-[#C49B54]" />
                <span>Book Appointment</span>
              </button>
            </div>

            {/* Mobile Right Controls (< 1024px) — Clean, Thumb-Friendly even at 320px */}
            <div className="flex lg:hidden items-center gap-1.5 min-[375px]:gap-2 shrink-0">
              <button
                type="button"
                onClick={onOpenSearch}
                aria-label="Search hospital"
                className="w-9 h-9 min-[375px]:w-10 min-[375px]:h-10 rounded-full bg-white border border-black/10 text-[#0D1117] flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
              >
                <FaSearch className="text-xs" />
              </button>

              <a
                href={HOSPITAL_INFO.emergencyTel}
                aria-label="Call 24x7 Emergency"
                className="h-9 min-[375px]:h-10 px-2.5 min-[375px]:px-3 rounded-full bg-[#8C001A] text-white text-[11px] font-bold inline-flex items-center gap-1.5 shadow-sm active:scale-95 transition-transform"
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-80" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
                </span>
                <span>SOS</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                aria-expanded={mobileMenuOpen}
                className="w-9 h-9 min-[375px]:w-10 min-[375px]:h-10 rounded-full bg-[#0D1117] text-white flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
              >
                <FaBars className="text-sm" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ================= PREMIUM MOBILE NAVIGATION DRAWER ================= */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 z-50 bg-[#0D1117]/70 backdrop-blur-sm flex justify-end"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 320 }}
              className="w-full max-w-[360px] h-full bg-[#FAF8F5] flex flex-col shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Brand Bar */}
              <div className="bg-[#0D1117] text-white px-5 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white p-1 flex items-center justify-center">
                    <img src="/logos/image_3.png" alt="Index Logo" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <p className="font-serif text-xl leading-none">Index Hospital</p>
                    <p className="text-[10px] text-[#C49B54] font-semibold tracking-wider uppercase mt-0.5">
                      Super Speciality · Indore
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
                >
                  <FaTimes className="text-sm" />
                </button>
              </div>

              {/* 24x7 Emergency Strip */}
              <a
                href={HOSPITAL_INFO.emergencyTel}
                className="bg-[#8C001A] text-white px-5 py-2.5 flex items-center justify-between text-xs font-semibold"
              >
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                  24×7 Trauma & Cardiac Emergency
                </span>
                <span className="tabular-nums font-bold underline">{HOSPITAL_INFO.emergencyDisplay}</span>
              </a>

              {/* Scrollable Menu Body */}
              <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
                {/* 2x2 Quick Action Tiles */}
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenBooking?.("");
                    }}
                    className="p-3.5 rounded-2xl bg-white border border-black/8 text-left space-y-1 shadow-2xs active:scale-[0.98] transition-transform cursor-pointer"
                  >
                    <FaCalendarAlt className="text-[#8C001A] text-sm" />
                    <p className="text-xs font-bold text-[#0D1117]">Book OPD</p>
                    <p className="text-[10px] text-[#525B66]">Same-day slots</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenSearch?.();
                    }}
                    className="p-3.5 rounded-2xl bg-white border border-black/8 text-left space-y-1 shadow-2xs active:scale-[0.98] transition-transform cursor-pointer"
                  >
                    <FaSearch className="text-[#8C001A] text-sm" />
                    <p className="text-xs font-bold text-[#0D1117]">Find Care</p>
                    <p className="text-[10px] text-[#525B66]">50+ Specialties</p>
                  </button>

                  <a
                    href={HOSPITAL_INFO.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3.5 rounded-2xl bg-white border border-black/8 text-left space-y-1 shadow-2xs"
                  >
                    <FaMapMarkerAlt className="text-[#8C001A] text-sm" />
                    <p className="text-xs font-bold text-[#0D1117]">Directions</p>
                    <p className="text-[10px] text-[#525B66]">Nemawar Rd</p>
                  </a>

                  <a
                    href={HOSPITAL_INFO.helplineTel}
                    className="p-3.5 rounded-2xl bg-white border border-black/8 text-left space-y-1 shadow-2xs"
                  >
                    <FaPhoneAlt className="text-[#8C001A] text-sm" />
                    <p className="text-xs font-bold text-[#0D1117]">Helpline</p>
                    <p className="text-[10px] text-[#525B66] tabular-nums">{HOSPITAL_INFO.helplineDisplay}</p>
                  </a>
                </div>

                {/* Accordion Sections */}
                <div className="bg-white rounded-2xl border border-black/8 divide-y divide-black/6 overflow-hidden">
                  {NAV_ITEMS.map((item) => {
                    const hasSub = item.subItems && item.subItems.length > 0;
                    const expanded = activeMobileAccordion === item.id;
                    return (
                      <div key={item.id}>
                        {hasSub ? (
                          <button
                            type="button"
                            aria-expanded={expanded}
                            onClick={() => setActiveMobileAccordion(expanded ? null : item.id)}
                            className="w-full px-4 py-3.5 flex items-center justify-between text-left cursor-pointer"
                          >
                            <span className="text-sm font-bold text-[#0D1117]">{item.label}</span>
                            <FaChevronDown
                              className={`text-[11px] text-[#525B66] transition-transform duration-200 ${
                                expanded ? "rotate-180 text-[#8C001A]" : ""
                              }`}
                            />
                          </button>
                        ) : (
                          <a
                            href={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="w-full px-4 py-3.5 flex items-center justify-between text-sm font-bold text-[#0D1117]"
                          >
                            <span>{item.label}</span>
                            <FaArrowRight className="text-[10px] text-[#525B66]" />
                          </a>
                        )}

                        {hasSub && expanded && (
                          <div className="bg-[#FAF8F5] px-4 py-2.5 space-y-2 border-t border-black/5">
                            {item.subItems.map((sub) => (
                              <a
                                key={sub.title}
                                href={sub.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="block py-1 text-xs font-semibold text-[#0D1117]/80 hover:text-[#8C001A]"
                              >
                                {sub.title}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Academic Affiliation */}
                <div className="bg-white rounded-2xl p-3.5 border border-black/8 flex items-center gap-3">
                  <img
                    src={HOSPITAL_INFO.logos.university}
                    alt="Malwanchal University Indore"
                    className="h-10 w-auto object-contain shrink-0"
                  />
                  <div className="text-[11px] text-[#525B66] leading-snug">
                    <p className="font-bold text-[#0D1117]">Malwanchal University</p>
                    <p>Index Group of Institutions, Indore</p>
                  </div>
                </div>
              </div>

              {/* Sticky Drawer Bottom CTA */}
              <div className="p-4 bg-white border-t border-black/8 pb-safe">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking?.("");
                  }}
                  className="w-full min-h-[48px] rounded-xl bg-[#0D1117] text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FaCalendarAlt className="text-[#C49B54]" />
                  <span>Schedule Doctor Consultation</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
