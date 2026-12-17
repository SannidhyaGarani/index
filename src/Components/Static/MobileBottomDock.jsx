// Mobile-only floating thumb bar with Home, Specialties, Book OPD, WhatsApp, and Call actions.
import React from "react";
import { Link } from "react-router-dom";
import { FaHome, FaStethoscope, FaCalendarAlt, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { SITE } from "../../content/site";

const MobileBottomDock = ({ onOpenBooking }) => {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 px-2.5 pb-2.5 pt-1 pointer-events-none pb-safe">
      <nav
        aria-label="Mobile quick dock"
        className="pointer-events-auto max-w-md mx-auto bg-[#0D1117]/95 backdrop-blur-xl text-white rounded-2xl border border-white/15 shadow-[0_16px_40px_rgba(0,0,0,0.35)] px-1.5 py-1.5 grid grid-cols-5 items-center gap-1"
      >
        <Link
          to="/"
          className="flex flex-col items-center justify-center py-1.5 rounded-xl text-white/80 hover:text-white active:scale-95 transition-all"
        >
          <FaHome className="text-sm text-[#C49B54]" />
          <span className="text-[10px] font-semibold mt-0.5">Home</span>
        </Link>

        <Link
          to="/cardiology-departments/"
          className="flex flex-col items-center justify-center py-1.5 rounded-xl text-white/80 hover:text-white active:scale-95 transition-all"
        >
          <FaStethoscope className="text-sm text-white/80" />
          <span className="text-[10px] font-semibold mt-0.5">Depts</span>
        </Link>

        <button
          type="button"
          onClick={() => onOpenBooking?.("")}
          className="flex flex-col items-center justify-center py-1.5 rounded-xl bg-[#8C001A] text-white shadow-md active:scale-95 transition-all cursor-pointer"
        >
          <FaCalendarAlt className="text-sm text-[#E2C285]" />
          <span className="text-[10px] font-bold mt-0.5">Book</span>
        </button>

        <a
          href={SITE.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center py-1.5 rounded-xl text-white/85 hover:text-white active:scale-95 transition-all"
        >
          <FaWhatsapp className="text-sm text-emerald-400" />
          <span className="text-[10px] font-semibold mt-0.5">WhatsApp</span>
        </a>

        <a
          href={SITE.phoneHref}
          className="flex flex-col items-center justify-center py-1.5 rounded-xl text-white/85 hover:text-white active:scale-95 transition-all"
        >
          <span className="relative inline-flex">
            <FaPhoneAlt className="text-sm text-[#E11D48]" />
            <span className="absolute -top-0.5 -right-1 h-1.5 w-1.5 rounded-full bg-[#E11D48] animate-ping" />
          </span>
          <span className="text-[10px] font-semibold mt-0.5">Call</span>
        </a>
      </nav>
    </div>
  );
};

export default MobileBottomDock;
