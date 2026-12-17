// Floating Call & WhatsApp quick buttons visible on desktop screens (mobile uses the bottom dock).
import React from "react";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { SITE } from "../content/site";

const FloatingActions = () => {
  return (
    <div className="hidden lg:flex fixed bottom-6 right-6 z-30 flex-col gap-2.5">
      <a
        href={SITE.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="h-11 px-4 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold inline-flex items-center gap-2 shadow-lg shadow-black/20 transition-all"
      >
        <FaWhatsapp className="text-base" />
        <span>WhatsApp</span>
      </a>
      <a
        href={SITE.phoneHref}
        aria-label="Call Hospital Helpline"
        className="h-11 px-4 rounded-full bg-[#0D1117] hover:bg-[#8C001A] text-white text-xs font-bold inline-flex items-center gap-2 shadow-lg shadow-black/20 border border-white/15 transition-all"
      >
        <FaPhoneAlt className="text-xs text-[#E2C285]" />
        <span className="tabular-nums">{SITE.phoneDisplay}</span>
      </a>
    </div>
  );
};

export default FloatingActions;
