import React from "react";
import { FaHome, FaStethoscope, FaCalendarAlt, FaPhoneAlt } from "react-icons/fa";
import { HOSPITAL_INFO } from "../../data/hospitalData";

const MobileBottomDock = ({ onOpenBooking }) => {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 px-3 pb-3 pt-1 pointer-events-none pb-safe">
      <nav
        aria-label="Mobile quick dock"
        className="pointer-events-auto max-w-md mx-auto bg-[#0D1117]/92 backdrop-blur-xl text-white rounded-2xl border border-white/15 shadow-[0_16px_40px_rgba(0,0,0,0.35)] px-2 py-1.5 grid grid-cols-4 items-center gap-1"
      >
        <a
          href="#"
          className="flex flex-col items-center justify-center py-1.5 rounded-xl text-white/80 hover:text-white active:scale-95 transition-all"
        >
          <FaHome className="text-sm text-[#C49B54]" />
          <span className="text-[10px] font-semibold mt-0.5">Home</span>
        </a>

        <a
          href="#departments"
          className="flex flex-col items-center justify-center py-1.5 rounded-xl text-white/80 hover:text-white active:scale-95 transition-all"
        >
          <FaStethoscope className="text-sm text-white/80" />
          <span className="text-[10px] font-semibold mt-0.5">Specialties</span>
        </a>

        <button
          type="button"
          onClick={() => onOpenBooking?.("")}
          className="flex flex-col items-center justify-center py-1.5 rounded-xl bg-[#8C001A] text-white shadow-md active:scale-95 transition-all cursor-pointer"
        >
          <FaCalendarAlt className="text-sm text-[#E2C285]" />
          <span className="text-[10px] font-bold mt-0.5">Book OPD</span>
        </button>

        <a
          href={HOSPITAL_INFO.emergencyTel}
          className="flex flex-col items-center justify-center py-1.5 rounded-xl text-white/80 hover:text-white active:scale-95 transition-all"
        >
          <span className="relative inline-flex">
            <FaPhoneAlt className="text-sm text-[#E11D48]" />
            <span className="absolute -top-0.5 -right-1 h-1.5 w-1.5 rounded-full bg-[#E11D48] animate-ping" />
          </span>
          <span className="text-[10px] font-semibold mt-0.5">24×7 SOS</span>
        </a>
      </nav>
    </div>
  );
};

export default MobileBottomDock;
