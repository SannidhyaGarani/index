// Reusable doctor profile card displaying portrait, qualification, department, and booking CTA.
import React from "react";
import { FaCalendarAlt } from "react-icons/fa";

const DoctorCard = ({ doctor, onBook }) => {
  if (!doctor) return null;

  return (
    <article className="bg-[#FAF8F5] rounded-3xl overflow-hidden border border-black/8 hover:border-[#8C001A]/30 transition-all flex flex-col justify-between group">
      <div>
        {doctor.image && (
          <div className="relative h-60 sm:h-64 bg-[#EAE5DD] overflow-hidden">
            <img
              src={doctor.image}
              alt={`${doctor.name}${doctor.qualification ? ` — ${doctor.qualification}` : ""}`}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/55 via-transparent to-transparent opacity-60" />
          </div>
        )}

        <div className="p-4 sm:p-5 space-y-1">
          {doctor.department && (
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8C001A]">
              {doctor.department}
            </p>
          )}
          <h3 className="font-serif text-xl sm:text-2xl text-[#0D1117] leading-tight">
            {doctor.name}
          </h3>
          {doctor.qualification && (
            <p className="text-xs font-medium text-[#525B66]">{doctor.qualification}</p>
          )}
        </div>
      </div>

      {onBook && (
        <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 border-t border-black/5">
          <button
            type="button"
            onClick={() => onBook(doctor.department || "", doctor.name)}
            className="w-full min-h-[42px] rounded-xl bg-white hover:bg-[#8C001A] text-[#0D1117] hover:text-white border border-black/10 hover:border-[#8C001A] text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <FaCalendarAlt className="text-[10px] text-[#C49B54]" />
            <span>Book Appointment</span>
          </button>
        </div>
      )}
    </article>
  );
};

export default DoctorCard;
