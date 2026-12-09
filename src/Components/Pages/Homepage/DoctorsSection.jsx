import React from "react";
import { motion } from "framer-motion";
import { FaCalendarAlt, FaUserMd } from "react-icons/fa";
import { DOCTORS } from "../../../data/hospitalData";

const DoctorsSection = ({ onOpenBooking }) => {
  return (
    <section id="doctors" className="w-full bg-white py-14 sm:py-20 lg:py-24 font-sans border-t border-black/6">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 xl:px-8 space-y-8 sm:space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[1px] w-6 bg-[#8C001A]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8C001A]">
                Our Doctors
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0D1117] leading-[1.08] tracking-tight">
              Specialists with{" "}
              <span className="italic text-[#8C001A]">10+ years of clinical experience.</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking?.("", "")}
            className="group self-start sm:self-auto min-h-[42px] px-5 rounded-full bg-[#FAF8F5] hover:bg-[#0D1117] text-[#0D1117] hover:text-white border border-black/10 text-xs font-bold inline-flex items-center gap-2 transition-colors cursor-pointer shrink-0"
          >
            <FaUserMd className="text-[#8C001A] group-hover:text-[#E2C285] transition-colors" />
            <span>Book With Any Specialist</span>
          </button>
        </div>

        {/* Mobile: Horizontal Snap Deck | Desktop: 4-Col Doctor Grid */}
        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0">
          {DOCTORS.map((doc, idx) => (
            <motion.article
              key={doc.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
              className="snap-start shrink-0 w-[72vw] sm:w-auto bg-[#FAF8F5] rounded-3xl overflow-hidden border border-black/8 hover:border-[#8C001A]/30 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-60 sm:h-64 bg-[#EAE5DD] overflow-hidden">
                  <img
                    src={doc.image}
                    alt={`${doc.name} — ${doc.qualification}`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/55 via-transparent to-transparent opacity-60" />
                </div>

                <div className="p-4 sm:p-5 space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8C001A]">
                    {doc.department}
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#0D1117] leading-tight">
                    {doc.name}
                  </h3>
                  <p className="text-xs font-medium text-[#525B66]">{doc.qualification}</p>
                </div>
              </div>

              <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 border-t border-black/5">
                <button
                  type="button"
                  onClick={() => onOpenBooking?.(doc.department, doc.name)}
                  className="w-full min-h-[40px] rounded-xl bg-white hover:bg-[#8C001A] text-[#0D1117] hover:text-white border border-black/10 hover:border-[#8C001A] text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <FaCalendarAlt className="text-[10px] text-[#C49B54]" />
                  <span>Book Appointment</span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DoctorsSection;
