import React, { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaChevronDown,
  FaCalendarAlt,
  FaArrowRight,
  FaClock,
} from "react-icons/fa";
import { HOSPITAL_INFO } from "../../data/hospitalData";

const Footer = ({ onOpenBooking }) => {
  const [openSection, setOpenSection] = useState("specialties");

  const linkGroups = [
    {
      id: "hospital",
      title: "Hospital",
      links: [
        { label: "Institutional Overview", href: "#about" },
        { label: "Accreditations & NABH", href: "#accreditations" },
        { label: "Care Philosophy", href: "#philosophy" },
        { label: "Clinical Suites & Gallery", href: "#gallery" },
        { label: "News & Breakthroughs", href: "#news" },
      ],
    },
    {
      id: "specialties",
      title: "Centers of Excellence",
      links: [
        { label: "Cardiology & Cath Lab", href: "#departments" },
        { label: "Neurology & Neurosurgery", href: "#departments" },
        { label: "Orthopedics & Robotics", href: "#departments" },
        { label: "Oncology & Cancer Care", href: "#departments" },
        { label: "3T MRI & Diagnostics", href: "#departments" },
      ],
    },
  ];

  return (
    <footer id="contact-footer" className="bg-[#0D1117] text-white font-sans">
      {/* ================= PRE-FOOTER CONCIERGE BANNER ================= */}
      <div className="border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 xl:px-8 py-12 sm:py-16">
          <div className="rounded-[28px] bg-gradient-to-br from-[#5E0011] via-[#8C001A] to-[#3A000B] p-6 sm:p-10 lg:p-12 border border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-2xl">
            <div className="space-y-2.5 max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E2C285]">
                24×7 Patient & Trauma Concierge
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.08]">
                Immediate specialist care,{" "}
                <span className="italic text-[#E2C285]">whenever you need us.</span>
              </h2>
              <p className="text-xs sm:text-sm text-white/80 max-w-xl">
                Walk into our Emergency & Trauma Command on Nemawar Road anytime, or reserve an OPD slot in under 30 seconds.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenBooking?.("")}
                className="min-h-[48px] px-6 rounded-full bg-white text-[#0D1117] hover:bg-[#FAF8F5] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
              >
                <FaCalendarAlt className="text-[#8C001A]" />
                <span>Book Appointment</span>
              </button>
              <a
                href={HOSPITAL_INFO.emergencyTel}
                className="min-h-[48px] px-6 rounded-full bg-[#0D1117]/60 hover:bg-[#0D1117] text-white border border-white/25 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-all"
              >
                <FaPhoneAlt className="text-[#E2C285] text-xs" />
                <span className="tabular-nums">Emergency: {HOSPITAL_INFO.emergencyDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MAIN FOOTER BODY ================= */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 xl:px-8 pt-12 sm:pt-16 pb-28 lg:pb-12 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand & Academic Identity (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white p-1.5 flex items-center justify-center shrink-0">
                <img
                  src="/logos/image_3.png"
                  alt="Index Hospital Crest"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-serif text-2xl text-white leading-none">
                  Index Hospital
                </h3>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C49B54] mt-1">
                  Super Speciality · Indore
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-white/65 leading-relaxed max-w-sm">
              A 1,000+ bed NABH & NABL accredited tertiary healthcare destination under Malwanchal University,
              delivering 24×7 emergency trauma, robotic surgery, and compassionate patient care.
            </p>

            {/* Malwanchal University Crest Pill */}
            <div className="inline-flex items-center gap-3 bg-white/[0.05] border border-white/10 rounded-2xl p-2.5 pr-4">
              <img
                src="/logos/image_5.png"
                alt="Malwanchal University"
                className="h-9 w-auto object-contain bg-white rounded-lg p-1"
              />
              <div className="text-[11px] leading-tight">
                <p className="font-bold text-white">Malwanchal University</p>
                <p className="text-white/55">Index Group of Institutions</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-2 pt-1">
              {[
                { icon: <FaFacebookF />, label: "Facebook" },
                { icon: <FaTwitter />, label: "Twitter" },
                { icon: <FaInstagram />, label: "Instagram" },
                { icon: <FaYoutube />, label: "YouTube" },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#contact-footer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-[#8C001A] border border-white/10 text-white/80 hover:text-white flex items-center justify-center text-xs transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns (Desktop 4 cols | Mobile Accordion) */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8">
            {linkGroups.map((group) => {
              const isOpen = openSection === group.id;
              return (
                <div
                  key={group.id}
                  className="border-b border-white/10 sm:border-none pb-3 sm:pb-0"
                >
                  <button
                    type="button"
                    onClick={() => setOpenSection(isOpen ? null : group.id)}
                    className="w-full sm:pointer-events-none flex items-center justify-between py-2 sm:py-0 text-left"
                  >
                    <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#C49B54]">
                      {group.title}
                    </h4>
                    <FaChevronDown
                      className={`sm:hidden text-[10px] text-white/60 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <ul
                    className={`mt-2 sm:mt-4 space-y-2.5 text-xs sm:text-sm text-white/70 ${
                      isOpen ? "block" : "hidden sm:block"
                    }`}
                  >
                    {group.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="hover:text-white transition-colors inline-flex items-center gap-1.5 group"
                        >
                          <span>{link.label}</span>
                          <FaArrowRight className="text-[9px] opacity-0 group-hover:opacity-100 transition-opacity text-[#C49B54]" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Campus Location & Contact Card (4 cols) */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-5 sm:p-6 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#C49B54]">
                Campus & Helplines
              </h4>

              <div className="space-y-3.5 text-xs sm:text-sm text-white/80">
                <a
                  href={HOSPITAL_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start gap-3 hover:text-white transition-colors"
                >
                  <FaMapMarkerAlt className="text-[#C49B54] text-sm mt-0.5 shrink-0" />
                  <span>{HOSPITAL_INFO.address}</span>
                </a>

                <div className="flex items-start gap-3">
                  <FaPhoneAlt className="text-[#C49B54] text-sm mt-0.5 shrink-0" />
                  <div className="space-y-0.5">
                    <a
                      href={HOSPITAL_INFO.emergencyTel}
                      className="block font-bold text-white tabular-nums hover:text-[#E2C285]"
                    >
                      {HOSPITAL_INFO.emergencyDisplay}{" "}
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-[#E11D48] ml-1">
                        24×7 Trauma
                      </span>
                    </a>
                    <a
                      href={HOSPITAL_INFO.helplineTel}
                      className="block text-xs text-white/65 tabular-nums hover:text-white"
                    >
                      OPD Desk: {HOSPITAL_INFO.helplineDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FaClock className="text-[#C49B54] text-sm mt-0.5 shrink-0" />
                  <span className="text-xs text-white/70">{HOSPITAL_INFO.opdHours}</span>
                </div>

                <a
                  href={`mailto:${HOSPITAL_INFO.email}`}
                  className="flex items-center gap-3 text-xs text-white/75 hover:text-white"
                >
                  <FaEnvelope className="text-[#C49B54] text-sm shrink-0" />
                  <span>{HOSPITAL_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Strip */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/50">
          <p>© {new Date().getFullYear()} {HOSPITAL_INFO.name}, Indore. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>NABH Accredited</span>
            <span>·</span>
            <span>NABL Certified</span>
            <span>·</span>
            <span>ISO 9001:2015</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
