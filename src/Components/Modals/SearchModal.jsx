import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaSearch, FaTimes, FaArrowRight, FaPhoneAlt, FaCalendarAlt } from "react-icons/fa";
import { DEPARTMENTS, DOCTORS, HOSPITAL_INFO, PILLARS } from "../../data/hospitalData";

const SearchModal = ({ isOpen, onClose, onBookDepartment }) => {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
      document.body.style.overflow = "hidden";
      const onKey = (e) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", onKey);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", onKey);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen, onClose]);

  const q = query.trim().toLowerCase();

  const matchedDepartments = DEPARTMENTS.filter(
    (d) =>
      !q ||
      d.name.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q) ||
      d.procedures.some((p) => p.toLowerCase().includes(q))
  );

  const matchedDoctors = DOCTORS.filter(
    (doc) =>
      !q ||
      doc.name.toLowerCase().includes(q) ||
      doc.department.toLowerCase().includes(q) ||
      doc.qualification.toLowerCase().includes(q)
  );

  const matchedPillars = PILLARS.filter(
    (p) => !q || p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q)
  );

  const quickTags = ["Cardiology", "Neurology", "Dr. Sudhir", "Urology", "IVF", "CT Scan"];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search Index Hospital"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#0D1117]/75 backdrop-blur-md flex items-start justify-center pt-4 sm:pt-16 px-3 sm:px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: -24, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -24, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="w-full max-w-2xl bg-[#FAF8F5] rounded-3xl shadow-2xl border border-black/10 overflow-hidden max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input Bar */}
            <div className="bg-white px-4 sm:px-5 py-3.5 border-b border-black/8 flex items-center gap-3">
              <FaSearch className="text-[#8C001A] text-sm shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search specialties, 3T MRI, robotic surgery, ICU..."
                className="flex-1 bg-transparent text-sm sm:text-base text-[#0D1117] placeholder:text-gray-400 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-xs font-semibold text-[#525B66] hover:text-[#0D1117] px-2 py-1 cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-9 h-9 rounded-full bg-[#FAF8F5] hover:bg-gray-200/70 text-[#0D1117] flex items-center justify-center cursor-pointer"
              >
                <FaTimes className="text-xs" />
              </button>
            </div>

            {/* Quick Tags */}
            <div className="px-4 sm:px-5 py-2.5 bg-white/60 border-b border-black/5 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#525B66] shrink-0 mr-1">
                Quick:
              </span>
              {quickTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setQuery(tag)}
                  className="px-2.5 py-1 rounded-full bg-white border border-black/10 text-[11px] font-semibold text-[#0D1117] hover:border-[#8C001A] hover:text-[#8C001A] shrink-0 transition-colors cursor-pointer"
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Results */}
            <div className="p-4 sm:p-5 overflow-y-auto space-y-5">
              {matchedDepartments.length > 0 && (
                <div className="space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#525B66]">
                    Centers of Excellence ({matchedDepartments.length})
                  </p>
                  <div className="divide-y divide-black/6 bg-white rounded-2xl border border-black/8 overflow-hidden">
                    {matchedDepartments.map((dept) => (
                      <div
                        key={dept.id}
                        className="p-3.5 flex items-center justify-between gap-3 hover:bg-[#FAF8F5] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={dept.image}
                            alt={dept.name}
                            className="w-12 h-12 rounded-xl object-cover shrink-0 border border-black/8"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-[#0D1117] truncate">{dept.name}</p>
                            <p className="text-[11px] text-[#525B66] truncate">
                              {dept.procedures.join(" · ")}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onBookDepartment(dept.name);
                          }}
                          className="shrink-0 min-h-[36px] px-3 rounded-lg bg-[#8C001A]/8 hover:bg-[#8C001A] text-[#8C001A] hover:text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <span>Book</span>
                          <FaArrowRight className="text-[10px]" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {matchedDoctors.length > 0 && (
                <div className="space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#525B66]">
                    Specialists ({matchedDoctors.length})
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {matchedDoctors.map((doc) => (
                      <button
                        key={doc.name}
                        type="button"
                        onClick={() => {
                          onClose();
                          onBookDepartment(doc.department, doc.name);
                        }}
                        className="p-3 bg-white rounded-2xl border border-black/8 hover:border-[#8C001A]/40 transition-colors flex items-center gap-3 text-left cursor-pointer"
                      >
                        <img
                          src={doc.image}
                          alt={doc.name}
                          className="w-11 h-11 rounded-xl object-cover object-top shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#0D1117] truncate">{doc.name}</p>
                          <p className="text-[10px] text-[#8C001A] font-semibold truncate">{doc.department}</p>
                          <p className="text-[10px] text-[#525B66] truncate">{doc.qualification}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedPillars.length > 0 && (
                <div className="space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#525B66]">
                    Hospital Capabilities
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {matchedPillars.map((p) => (
                      <a
                        key={p.id}
                        href="#pillars"
                        onClick={onClose}
                        className="p-3.5 bg-white rounded-2xl border border-black/8 hover:border-[#8C001A]/40 transition-colors"
                      >
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C001A]">
                          {p.badge}
                        </span>
                        <p className="text-xs font-bold text-[#0D1117] mt-0.5">{p.title}</p>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {matchedDepartments.length === 0 && matchedDoctors.length === 0 && matchedPillars.length === 0 && (
                <div className="text-center py-8 space-y-3">
                  <p className="font-serif text-2xl text-[#0D1117]">No exact clinical match found</p>
                  <p className="text-xs text-[#525B66]">
                    Speak directly with our 24×7 medical concierge or schedule a general physician consultation.
                  </p>
                  <div className="flex items-center justify-center gap-2.5 pt-1">
                    <a
                      href={HOSPITAL_INFO.helplineTel}
                      className="px-4 py-2.5 rounded-xl bg-white border border-black/12 text-xs font-bold text-[#0D1117] inline-flex items-center gap-2"
                    >
                      <FaPhoneAlt className="text-[#8C001A]" />
                      <span>{HOSPITAL_INFO.helplineDisplay}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onBookDepartment("");
                      }}
                      className="px-4 py-2.5 rounded-xl bg-[#8C001A] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
                    >
                      <FaCalendarAlt />
                      <span>Book General OPD</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchModal;
