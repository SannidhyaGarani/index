import React, { useState, useEffect, useRef } from "react";
import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaHome,
  FaChevronDown,
  FaSearch,
  FaBars,
  FaTimes,
  FaCalendarAlt,
  FaAmbulance,
  FaShieldAlt,
  FaAward,
} from "react-icons/fa";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  const ticking = useRef(false);

  // Optimized 60fps scroll listener using requestAnimationFrame and passive listener
  useEffect(() => {
    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          if (window.scrollY > 40) {
            setScrolled(true);
          } else {
            setScrolled(false);
          }
          ticking.current = false;
        });
        ticking.current = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDropdown = (label) => {
    setActiveDropdown(activeDropdown === label ? null : label);
  };

  const navItems = [
    {
      label: "ABOUT US",
      hasDropdown: true,
      href: "#",
      subItems: [
        "Overview & Vision",
        "Chairman's Message",
        "Leadership Team",
        "Awards & Accreditations",
        "Quality & Safety Standards",
      ],
    },
    {
      label: "DEPARTMENTS",
      hasDropdown: true,
      href: "#",
      subItems: [
        "Cardiology & Cardiac Surgery",
        "Neurology & Neurosurgery",
        "Orthopedics & Joint Replacement",
        "Gastroenterology & Hepatology",
        "Oncology & Cancer Care",
        "Pediatrics & Neonatology",
        "Nephrology & Urology",
        "General & Laparoscopic Surgery",
      ],
    },
    {
      label: "FACILITIES & SERVICES",
      hasDropdown: true,
      href: "#",
      subItems: [
        "24x7 Emergency & Trauma Center",
        "Advanced ICU & Critical Care",
        "Modern Modular Operation Theaters",
        "Advanced Diagnostics & Imaging (MRI/CT)",
        "24x7 Blood Bank & Pharmacy",
        "State-of-the-Art Dialysis Center",
      ],
    },
    { label: "SPECIAL SCHOOL", hasDropdown: false, href: "#" },
    {
      label: "EXPLORE",
      hasDropdown: true,
      href: "#",
      subItems: [
        "Patient & Visitor Guide",
        "Insurance & TPA Partners",
        "Preventive Health Checkup Packages",
        "News & Media Gallery",
        "Hospital Virtual Tour",
      ],
    },
    { label: "CAREER", hasDropdown: false, href: "#" },
    { label: "CONTACT US", hasDropdown: false, href: "#" },
  ];

  const quickSearches = ["Cardiology", "Neurology", "Orthopedics", "Emergency", "Oncology"];

  return (
    <header
      className={`w-full font-sans sticky top-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-2xl bg-white/95 backdrop-blur-md" : "shadow-xl"
      }`}
    >
      {/* ================= 1. TOP ANNOUNCEMENT BAR (Smooth Hardware Accelerated Collapse) ================= */}
      <div
        className={`bg-gradient-to-r from-[#4A0000] via-[#7A0000] to-[#4A0000] text-white text-[11px] font-medium border-b border-amber-500/20 transition-all duration-300 ${
          scrolled ? "max-h-0 py-0 opacity-0 border-none overflow-hidden" : "max-h-12 py-1.5 opacity-100"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-6">
            <a
              href="tel:07311000000"
              className="flex items-center gap-2 bg-red-950/80 hover:bg-red-950 px-3 py-0.5 rounded-full text-amber-300 font-extrabold transition-all border border-amber-400/40 shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400"></span>
              </span>
              <FaAmbulance className="text-xs text-amber-300" />
              <span>Emergency 24x7:</span>
              <span className="tracking-wider">0731-X00000XX</span>
            </a>

            <span className="hidden md:inline-block text-white/30">|</span>

            <div className="hidden md:flex items-center gap-2 text-white/90">
              <FaClock className="text-xs text-amber-300" />
              <span>OPD Timings: Mon-Sat 8:00 AM - 8:00 PM | Sun 8:00 AM - 2:00 PM</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center gap-2 text-[10px]">
              <span className="flex items-center gap-1 bg-white/10 px-2.5 py-0.5 rounded-full border border-amber-300/30 font-semibold tracking-wide text-amber-200 shadow-sm">
                <FaShieldAlt className="text-amber-300 text-[10px]" /> NABH Accredited
              </span>
              <span className="flex items-center gap-1 bg-white/10 px-2.5 py-0.5 rounded-full border border-amber-300/30 font-semibold tracking-wide text-amber-200 shadow-sm">
                <FaAward className="text-amber-300 text-[10px]" /> ISO 9001:2015
              </span>
            </div>

            <span className="hidden lg:inline-block text-white/30">|</span>

            <div className="flex items-center gap-1.5">
              <a
                href="#"
                aria-label="Facebook"
                className="w-5 h-5 rounded-full bg-white/10 hover:bg-[#3B5998] hover:scale-110 text-white flex items-center justify-center transition-all border border-white/10"
              >
                <FaFacebookF className="text-[9px]" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="w-5 h-5 rounded-full bg-white/10 hover:bg-[#1DA1F2] hover:scale-110 text-white flex items-center justify-center transition-all border border-white/10"
              >
                <FaTwitter className="text-[9px]" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-5 h-5 rounded-full bg-white/10 hover:bg-[#E1306C] hover:scale-110 text-white flex items-center justify-center transition-all border border-white/10"
              >
                <FaInstagram className="text-[9px]" />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="w-5 h-5 rounded-full bg-white/10 hover:bg-[#FF0000] hover:scale-110 text-white flex items-center justify-center transition-all border border-white/10"
              >
                <FaYoutube className="text-[9px]" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ================= 2. MIDDLE BRANDING & SEARCH BAR ================= */}
      <div
        className={`bg-gradient-to-r from-gray-50 via-white to-gray-50 border-b border-gray-200/90 transition-all duration-300 ${
          scrolled ? "py-2" : "py-3"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 flex items-center justify-between gap-4 lg:gap-8">
          <div className="flex items-center gap-4 lg:gap-6 shrink-0">
            <a href="/" className="flex items-center gap-3 group">
              <div
                className={`p-1 bg-white rounded-2xl shadow-md border border-amber-500/20 group-hover:border-amber-500/40 transition-all ${
                  scrolled ? "p-0.5" : "p-1.5"
                }`}
              >
                <img
                  src="/logos/image_3.png"
                  alt="Index Hospital Emblem"
                  className={`w-auto object-contain transition-all duration-300 group-hover:scale-105 ${
                    scrolled ? "h-10 sm:h-11 lg:h-12" : "h-12 sm:h-14 lg:h-[62px]"
                  }`}
                />
              </div>
              <div className="flex flex-col justify-center">
                <span
                  className={`text-[#A50000] font-black tracking-tight leading-none font-serif transition-all duration-300 ${
                    scrolled ? "text-xl sm:text-2xl lg:text-2xl" : "text-2xl sm:text-3xl lg:text-[34px]"
                  }`}
                >
                  INDEX
                </span>
                <span className="text-[8px] sm:text-[9px] lg:text-[10px] font-extrabold text-gray-800 tracking-wider uppercase leading-tight mt-0.5">
                  SUPER SPECIALITY HOSPITAL
                </span>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="h-[1.5px] bg-[#A50000] flex-1"></span>
                  <span className="text-[#A50000] text-[8px] font-black tracking-widest leading-none px-0.5">
                    INDORE
                  </span>
                  <span className="h-[1.5px] bg-[#A50000] flex-1"></span>
                </div>
              </div>
            </a>

            <div className="hidden lg:block h-12 w-[1px] bg-gradient-to-b from-transparent via-gray-300 to-transparent shrink-0" />

            <div className="hidden lg:flex items-center bg-white p-1.5 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-all shrink-0">
              <img
                src="/logos/image_5.png"
                alt="Malwanchal University Indore"
                className={`w-auto object-contain transition-all duration-300 ${
                  scrolled ? "h-10 xl:h-12" : "h-12 xl:h-[64px]"
                }`}
              />
            </div>
          </div>

          {/* Search Box */}
          <div className="hidden md:flex flex-1 max-w-md mx-2 flex-col justify-center">
            <div
              className={`relative flex items-center bg-white rounded-full border transition-all duration-300 shadow-sm ${
                searchFocused
                  ? "border-[#A50000] ring-4 ring-red-500/10 shadow-md"
                  : "border-gray-300 hover:border-gray-400"
              }`}
            >
              <FaSearch className="ml-3 text-gray-400 text-xs shrink-0" />
              <input
                type="text"
                placeholder="Search doctors, departments, treatments..."
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-gray-800 text-xs px-2.5 py-2 outline-none placeholder-gray-400 font-medium"
              />
              <button
                type="button"
                className="mr-1 px-3.5 py-1 bg-[#A50000] hover:bg-[#800000] text-white text-xs font-bold rounded-full transition-colors shrink-0 shadow-sm"
              >
                Search
              </button>
            </div>

            {!scrolled && (
              <div className="hidden lg:flex items-center gap-1.5 mt-1 px-2">
                <span className="text-[10px] text-gray-400 font-semibold">Popular:</span>
                {quickSearches.map((term, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSearchQuery(term)}
                    className="text-[10px] text-gray-600 hover:text-[#A50000] bg-white hover:bg-red-50 px-2 py-0.5 rounded-full transition-colors font-medium border border-gray-200"
                  >
                    {term}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Contact Cards */}
          <div className="hidden xl:flex items-center gap-4 shrink-0">
            <div className="flex items-center gap-2.5 bg-white p-2 rounded-2xl border border-gray-200/90 shadow-sm hover:shadow-md transition-all">
              <div className="w-8 h-8 rounded-xl bg-red-50 text-[#A50000] flex items-center justify-center text-xs shrink-0 border border-red-100">
                <FaPhoneAlt />
              </div>
              <div className="text-xs leading-tight">
                <p className="text-gray-400 text-[9px] font-bold uppercase tracking-wider">24x7 Helpline</p>
                <p className="font-black text-[#A50000] text-xs">0731-X00000XX</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 bg-white p-2 rounded-2xl border border-gray-200/90 shadow-sm hover:shadow-md transition-all">
              <div className="w-8 h-8 rounded-xl bg-red-50 text-[#A50000] flex items-center justify-center text-xs shrink-0 border border-red-100">
                <FaMapMarkerAlt />
              </div>
              <div className="text-xs leading-tight">
                <p className="font-extrabold text-gray-900 text-[11px]">Nemawar Road, Indore</p>
                <p className="text-gray-500 text-[10px]">Near Khudel, MP 452016</p>
              </div>
            </div>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex xl:hidden items-center gap-2">
            <a
              href="#book-appointment"
              className="flex items-center gap-1.5 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-gray-950 text-xs font-black px-3 py-1.5 rounded-xl shadow-md border border-amber-200"
            >
              <FaCalendarAlt className="text-xs text-[#A50000]" />
              <span>Book</span>
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-[#A50000] bg-red-50 hover:bg-red-100 rounded-xl transition-colors focus:outline-none border border-red-200"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
            </button>
          </div>
        </div>
      </div>

      {/* ================= 3. NAVIGATION BAR ================= */}
      <nav className="bg-gradient-to-r from-[#7A0000] via-[#9E0000] to-[#7A0000] text-white hidden lg:block shadow-xl border-t-2 border-amber-400/30">
        <div className="max-w-[1440px] mx-auto px-4 flex items-center justify-between">
          <ul className="flex items-center h-11">
            <li className="h-full flex items-center pr-2">
              <a
                href="/"
                className="w-7 h-7 bg-white/10 hover:bg-white hover:text-[#A50000] text-white rounded-lg flex items-center justify-center transition-all duration-200 border border-white/20"
                title="Home"
              >
                <FaHome className="text-xs" />
              </a>
            </li>

            <li className="h-3.5 w-[1px] bg-white/20 mx-1" />

            {navItems.map((item, idx) => (
              <React.Fragment key={idx}>
                <li className="relative group h-full flex items-center">
                  <a
                    href={item.href}
                    className="flex items-center gap-1.5 px-3 h-full text-white text-[12px] font-bold tracking-wider hover:bg-white/15 hover:border-b-2 hover:border-amber-300 transition-all duration-150 whitespace-nowrap"
                  >
                    <span>{item.label}</span>
                    {item.hasDropdown && (
                      <FaChevronDown className="text-[8px] opacity-75 group-hover:rotate-180 transition-transform duration-200" />
                    )}
                  </a>

                  {item.hasDropdown && item.subItems && (
                    <div className="absolute left-0 top-full hidden group-hover:block bg-white text-gray-800 shadow-2xl rounded-b-2xl border-t-4 border-[#A50000] min-w-[250px] z-50 py-2">
                      {item.subItems.map((sub, sIdx) => (
                        <a
                          key={sIdx}
                          href="#"
                          className="flex items-center justify-between px-4 py-2 text-[12px] font-semibold text-gray-700 hover:bg-red-50 hover:text-[#A50000] transition-colors border-b border-gray-50 last:border-none"
                        >
                          <span>{sub}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </li>

                {idx < navItems.length - 1 && (
                  <li className="h-3.5 w-[1px] bg-white/20 mx-0.5" />
                )}
              </React.Fragment>
            ))}
          </ul>

          <div className="flex items-center py-1">
            <a
              href="#book-appointment"
              className="flex items-center gap-1.5 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-gray-950 text-xs font-black px-4 py-1.5 rounded-full shadow-lg hover:scale-105 transition-all duration-300 border border-amber-200/80 uppercase tracking-wide"
            >
              <FaCalendarAlt className="text-xs text-[#8E0000]" />
              <span>Book Appointment</span>
            </a>
          </div>
        </div>
      </nav>

      {/* ================= 4. MOBILE DRAWER ================= */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex justify-end animate-fadeIn"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="bg-white w-full max-w-xs h-full shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#4A0000] via-[#7A0000] to-[#4A0000] text-white p-4 flex items-center justify-between border-b border-amber-400/30">
              <div className="flex items-center gap-2.5">
                <img
                  src="/logos/image_3.png"
                  alt="Index Logo"
                  className="h-9 w-auto bg-white rounded-xl p-1 shadow-sm"
                />
                <div>
                  <h3 className="font-extrabold text-sm font-serif leading-none">INDEX HOSPITAL</h3>
                  <p className="text-[9px] text-amber-300/90 mt-0.5 font-bold">Super Speciality Hospital</p>
                </div>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 hover:bg-white/20 rounded-full transition-colors text-white"
              >
                <FaTimes className="text-xl" />
              </button>
            </div>

            <div className="bg-gradient-to-r from-red-50 via-white to-amber-50 p-2.5 border-b border-gray-200 flex items-center justify-center">
              <img
                src="/logos/image_5.png"
                alt="Malwanchal University"
                className="h-11 w-auto object-contain"
              />
            </div>

            <div className="p-3 bg-gray-100 border-b border-gray-200">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search doctors, departments..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white text-gray-800 text-xs px-3 py-2 pr-8 rounded-xl border border-gray-300 focus:outline-none focus:border-[#A50000]"
                />
                <FaSearch className="absolute right-3 top-2.5 text-gray-400 text-xs" />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto py-2 divide-y divide-gray-100">
              <a
                href="/"
                className="flex items-center gap-3 px-5 py-3 text-gray-800 font-bold text-xs hover:bg-red-50 hover:text-[#A50000]"
              >
                <FaHome className="text-[#A50000] text-sm" />
                <span>HOME</span>
              </a>

              {navItems.map((item, idx) => (
                <div key={idx} className="flex flex-col">
                  <button
                    onClick={() => item.hasDropdown && toggleDropdown(item.label)}
                    className="flex items-center justify-between px-5 py-3 text-left text-gray-800 font-bold text-xs hover:bg-red-50 hover:text-[#A50000] transition-colors"
                  >
                    <span>{item.label}</span>
                    {item.hasDropdown && (
                      <FaChevronDown
                        className={`text-[10px] text-gray-400 transition-transform ${
                          activeDropdown === item.label ? "rotate-180 text-[#A50000]" : ""
                        }`}
                      />
                    )}
                  </button>

                  {item.hasDropdown && activeDropdown === item.label && item.subItems && (
                    <div className="bg-gray-50 py-1.5 px-6 space-y-1.5 border-l-2 border-[#A50000] ml-5 my-1">
                      {item.subItems.map((sub, sIdx) => (
                        <a
                          key={sIdx}
                          href="#"
                          className="block py-1 text-[11px] font-medium text-gray-600 hover:text-[#A50000]"
                        >
                          {sub}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-200 space-y-2.5">
              <a
                href="#book-appointment"
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-gray-950 text-xs font-black py-3 rounded-xl shadow-lg border border-amber-200 uppercase tracking-wide"
              >
                <FaCalendarAlt className="text-[#8E0000]" />
                <span>Book Appointment</span>
              </a>
              <div className="text-center text-[10px] text-gray-500">
                Emergency 24x7: <span className="font-bold text-[#A50000]">0731-X00000XX</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
