// Global site footer displaying pre-footer concierge CTA, navigation links, campus address, and helplines.
import React, { useState } from "react";
import { Link } from "react-router-dom";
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
  FaWhatsapp,
} from "react-icons/fa";
import { SITE } from "../../content/site";

const SOCIAL_ICONS = {
  facebook: <FaFacebookF />,
  twitter: <FaTwitter />,
  instagram: <FaInstagram />,
  youtube: <FaYoutube />,
};

const Footer = ({ onOpenBooking }) => {
  const [openSection, setOpenSection] = useState("departments");

  return (
    <footer id="contact-footer" className="bg-[#0D1117] text-white font-sans">
      <div className="border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 xl:px-8 py-12 sm:py-16">
          <div className="rounded-[28px] bg-gradient-to-br from-[#5E0011] via-[#8C001A] to-[#3A000B] p-6 sm:p-10 lg:p-12 border border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-2xl">
            <div className="space-y-2.5 max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E2C285]">
                {SITE.ui.conciergeKicker}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.08]">
                {SITE.ui.conciergeTitle}{" "}
                <span className="italic text-[#E2C285]">{SITE.ui.conciergeItalic}</span>
              </h2>
              <p className="text-xs sm:text-sm text-white/80 max-w-xl">{SITE.ui.conciergeSubtitle}</p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onOpenBooking?.("")}
                className="min-h-[48px] px-6 rounded-full bg-white text-[#0D1117] hover:bg-[#FAF8F5] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
              >
                <FaCalendarAlt className="text-[#8C001A]" />
                <span>{SITE.ui.bookCta}</span>
              </button>
              <a
                href={SITE.phoneHref}
                className="min-h-[48px] px-6 rounded-full bg-[#0D1117]/60 hover:bg-[#0D1117] text-white border border-white/25 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-all"
              >
                <FaPhoneAlt className="text-[#E2C285] text-xs" />
                <span className="tabular-nums">Emergency: {SITE.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 xl:px-8 pt-12 sm:pt-16 pb-28 lg:pb-12 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-4 space-y-5">
            <div className="bg-white rounded-2xl px-3.5 py-2.5 inline-flex items-center">
              <img
                src={SITE.logos.officialWordmark}
                alt={SITE.fullEntity}
                className="h-11 w-auto object-contain"
              />
            </div>

            <p className="text-xs sm:text-sm text-white/65 leading-relaxed max-w-sm">
              {SITE.ui.footerSummary}
            </p>

            <div className="inline-flex items-center gap-3 bg-white rounded-2xl px-3 py-2">
              <img src={SITE.logos.university} alt={SITE.university} className="h-9 w-auto object-contain" />
            </div>

            <div className="flex items-center gap-2 pt-1">
              {SITE.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-[#8C001A] border border-white/10 text-white/80 hover:text-white flex items-center justify-center text-xs transition-colors"
                >
                  {SOCIAL_ICONS[social.id]}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8">
            {SITE.footerGroups.map((group) => {
              const isOpen = openSection === group.id;
              return (
                <div key={group.id} className="border-b border-white/10 sm:border-none pb-3 sm:pb-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenSection(isOpen ? null : group.id)}
                    className="w-full sm:pointer-events-none flex items-center justify-between py-2 sm:py-0 text-left cursor-pointer"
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

                  <ul className={`mt-2 sm:mt-4 space-y-2.5 text-xs sm:text-sm text-white/70 ${isOpen ? "block" : "hidden sm:block"}`}>
                    {group.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          to={link.to}
                          className="hover:text-white transition-colors inline-flex items-center gap-1.5 group"
                        >
                          <span>{link.label}</span>
                          <FaArrowRight className="text-[9px] opacity-0 group-hover:opacity-100 transition-opacity text-[#C49B54]" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-5 sm:p-6 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#C49B54]">
                Campus & Helplines
              </h4>
              <div className="space-y-3.5 text-xs sm:text-sm text-white/80">
                <a href={SITE.mapsUrl} target="_blank" rel="noreferrer" className="flex items-start gap-3 hover:text-white">
                  <FaMapMarkerAlt className="text-[#C49B54] text-sm mt-0.5 shrink-0" />
                  <span>{SITE.address}</span>
                </a>
                <div className="flex items-start gap-3">
                  <FaPhoneAlt className="text-[#C49B54] text-sm mt-0.5 shrink-0" />
                  <a href={SITE.phoneHref} className="font-bold text-white tabular-nums hover:text-[#E2C285]">
                    {SITE.phoneDisplay}
                  </a>
                </div>
                <a href={SITE.whatsappHref} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-xs text-emerald-300 hover:text-emerald-200">
                  <FaWhatsapp className="text-sm shrink-0" />
                  <span>WhatsApp OPD Helpdesk</span>
                </a>
                <div className="flex items-start gap-3">
                  <FaClock className="text-[#C49B54] text-sm mt-0.5 shrink-0" />
                  <span className="text-xs text-white/70">{SITE.opdHours}</span>
                </div>
                <div className="flex items-start gap-3 text-xs text-white/75">
                  <FaEnvelope className="text-[#C49B54] text-sm shrink-0 mt-0.5" />
                  <div className="flex flex-wrap gap-x-2 gap-y-0.5 min-w-0">
                    <a href={`mailto:${SITE.email}`} className="hover:text-white break-all">{SITE.email}</a>
                    <span className="text-white/30">·</span>
                    <a href={`mailto:${SITE.marketingEmail}`} className="hover:text-white break-all">{SITE.marketingEmail}</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/50">
          <p>© {new Date().getFullYear()} {SITE.hospitalName}, {SITE.city}. {SITE.ui.copyrightNote}</p>
          <div className="flex items-center gap-4">
            {SITE.ui.accreditationsLine.map((item, idx) => (
              <React.Fragment key={item}>
                {idx > 0 && <span>·</span>}
                <span>{item}</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
