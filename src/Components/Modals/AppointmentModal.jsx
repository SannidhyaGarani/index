import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaTimes,
  FaCalendarAlt,
  FaCheckCircle,
  FaPhoneAlt,
  FaUserMd,
  FaVideo,
  FaAmbulance,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";
import { DEPARTMENTS, DOCTORS, HOSPITAL_INFO } from "../../data/hospitalData";

const AppointmentModal = ({ isOpen, onClose, initialDepartment = "", initialDoctor = "" }) => {
  const [visitType, setVisitType] = useState("opd");
  const [department, setDepartment] = useState(initialDepartment || "Department of Cardiology");
  const [doctor, setDoctor] = useState(initialDoctor || "Any Available Senior Specialist");
  const [dayChoice, setDayChoice] = useState("Today");
  const [slot, setSlot] = useState("10:00 AM – 12:30 PM");
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [submittedRef, setSubmittedRef] = useState(null);

  useEffect(() => {
    if (initialDepartment) {
      setDepartment(initialDepartment);
    }
    if (initialDoctor) {
      setDoctor(initialDoctor);
    } else if (isOpen && !initialDoctor) {
      setDoctor("Any Available Senior Specialist");
    }
  }, [initialDepartment, initialDoctor, isOpen]);

  useEffect(() => {
    if (isOpen) {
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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!patientName.trim() || !phone.trim()) return;
    const code = `IDX-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
  };

  const resetAndClose = () => {
    setSubmittedRef(null);
    setPatientName("");
    setPhone("");
    onClose();
  };

  const visitModes = [
    { id: "opd", label: "In-Person OPD", icon: <FaUserMd /> },
    { id: "video", label: "Video Consult", icon: <FaVideo /> },
    { id: "callback", label: "Urgent Callback", icon: <FaAmbulance /> },
  ];

  const timeSlots = ["10:00 AM – 12:30 PM", "01:00 PM – 04:00 PM", "04:30 PM – 07:30 PM"];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Schedule Your Visit"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#0D1117]/75 backdrop-blur-md flex items-end sm:items-center justify-center sm:p-4"
          onClick={resetAndClose}
        >
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="w-full sm:max-w-xl bg-[#FAF8F5] rounded-t-[28px] sm:rounded-[28px] shadow-2xl border border-black/10 overflow-hidden max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Sheet Drag Handle */}
            <div className="sm:hidden flex justify-center pt-3 pb-1 bg-white">
              <span className="w-10 h-1 rounded-full bg-gray-300" />
            </div>

            {/* Header */}
            <div className="bg-white px-5 sm:px-7 py-4 border-b border-black/8 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C001A]">
                  Patient Concierge · Indore
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#0D1117] leading-tight">
                  {submittedRef ? "Appointment Requested" : "Schedule Your Visit"}
                </h3>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close appointment modal"
                className="w-10 h-10 rounded-full bg-[#FAF8F5] hover:bg-gray-200/70 text-[#0D1117] flex items-center justify-center transition-colors cursor-pointer"
              >
                <FaTimes className="text-sm" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-7 overflow-y-auto space-y-5">
              {submittedRef ? (
                <div className="bg-white rounded-2xl p-6 border border-black/8 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center mx-auto text-2xl">
                    <FaCheckCircle />
                  </div>
                  <div className="space-y-1">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#8C001A] bg-[#8C001A]/8 px-3 py-1 rounded-full">
                      Ref: {submittedRef}
                    </span>
                    <h4 className="font-serif text-2xl text-[#0D1117] pt-1">
                      Thank you, {patientName}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#525B66] leading-relaxed">
                      Our OPD coordinator will confirm your <strong className="text-[#0D1117]">{department}</strong>{" "}
                      ({doctor}) slot for <strong className="text-[#0D1117]">{dayChoice}, {slot}</strong>{" "}
                      on <span className="tabular-nums font-semibold text-[#0D1117]">{phone}</span> within 15 minutes.
                    </p>
                  </div>

                  <div className="bg-[#FAF8F5] rounded-xl p-3.5 text-left text-xs text-[#525B66] flex items-start gap-2.5 border border-black/5">
                    <FaMapMarkerAlt className="text-[#8C001A] mt-0.5 shrink-0" />
                    <span>{HOSPITAL_INFO.address}</span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                    <a
                      href={HOSPITAL_INFO.helplineTel}
                      className="flex-1 min-h-[44px] rounded-xl border border-black/15 bg-white text-[#0D1117] font-semibold text-xs flex items-center justify-center gap-2 hover:bg-gray-50"
                    >
                      <FaPhoneAlt className="text-[#8C001A]" />
                      <span>Call Desk: {HOSPITAL_INFO.helplineDisplay}</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="flex-1 min-h-[44px] rounded-xl bg-[#0D1117] text-white font-semibold text-xs hover:bg-[#8C001A] transition-colors cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Consultation Type */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[#525B66]">
                      Consultation Type
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {visitModes.map((mode) => (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setVisitType(mode.id)}
                          className={`min-h-[44px] px-2.5 py-2 rounded-xl text-xs font-semibold flex flex-col sm:flex-row items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                            visitType === mode.id
                              ? "bg-[#0D1117] text-white border-[#0D1117] shadow-sm"
                              : "bg-white text-[#525B66] border-black/10 hover:border-black/25"
                          }`}
                        >
                          <span className={visitType === mode.id ? "text-[#C49B54]" : "text-[#8C001A]"}>
                            {mode.icon}
                          </span>
                          <span className="text-[11px] sm:text-xs">{mode.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Department & Preferred Doctor */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label htmlFor="appt-dept" className="text-[11px] font-bold uppercase tracking-wider text-[#525B66]">
                        Medical Specialty
                      </label>
                      <select
                        id="appt-dept"
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        className="w-full min-h-[46px] bg-white border border-black/12 rounded-xl px-3.5 text-sm font-medium text-[#0D1117] focus:outline-none focus:border-[#8C001A]"
                      >
                        {DEPARTMENTS.map((d) => (
                          <option key={d.id} value={d.name}>
                            {d.name}
                          </option>
                        ))}
                        <option value="General & Laparoscopic Surgery">
                          General & Laparoscopic Surgery
                        </option>
                        <option value="General Medicine & Preventive Health">
                          General Medicine & Preventive Health
                        </option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="appt-doc" className="text-[11px] font-bold uppercase tracking-wider text-[#525B66]">
                        Preferred Specialist
                      </label>
                      <select
                        id="appt-doc"
                        value={doctor}
                        onChange={(e) => setDoctor(e.target.value)}
                        className="w-full min-h-[46px] bg-white border border-black/12 rounded-xl px-3.5 text-sm font-medium text-[#0D1117] focus:outline-none focus:border-[#8C001A]"
                      >
                        <option value="Any Available Senior Specialist">
                          Any Available Specialist
                        </option>
                        {DOCTORS.map((doc) => (
                          <option key={doc.name} value={doc.name}>
                            {doc.name} ({doc.department})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Day & Slot */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-[#525B66]">
                        Preferred Day
                      </label>
                      <div className="grid grid-cols-3 gap-1.5">
                        {["Today", "Tomorrow", "This Week"].map((day) => (
                          <button
                            key={day}
                            type="button"
                            onClick={() => setDayChoice(day)}
                            className={`min-h-[42px] rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                              dayChoice === day
                                ? "bg-[#8C001A] text-white border-[#8C001A]"
                                : "bg-white text-[#525B66] border-black/10 hover:border-black/25"
                            }`}
                          >
                            {day}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="appt-slot" className="text-[11px] font-bold uppercase tracking-wider text-[#525B66]">
                        Preferred Window
                      </label>
                      <select
                        id="appt-slot"
                        value={slot}
                        onChange={(e) => setSlot(e.target.value)}
                        className="w-full min-h-[42px] bg-white border border-black/12 rounded-xl px-3 text-xs font-semibold text-[#0D1117] focus:outline-none focus:border-[#8C001A]"
                      >
                        {timeSlots.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Patient Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label htmlFor="appt-name" className="text-[11px] font-bold uppercase tracking-wider text-[#525B66]">
                        Patient Full Name
                      </label>
                      <input
                        id="appt-name"
                        type="text"
                        required
                        placeholder="e.g. Rajesh Sharma"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        className="w-full min-h-[46px] bg-white border border-black/12 rounded-xl px-3.5 text-sm text-[#0D1117] placeholder:text-gray-400 focus:outline-none focus:border-[#8C001A]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="appt-phone" className="text-[11px] font-bold uppercase tracking-wider text-[#525B66]">
                        Mobile Number
                      </label>
                      <input
                        id="appt-phone"
                        type="tel"
                        required
                        placeholder="+91 98XXX XXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full min-h-[46px] bg-white border border-black/12 rounded-xl px-3.5 text-sm text-[#0D1117] placeholder:text-gray-400 tabular-nums focus:outline-none focus:border-[#8C001A]"
                      />
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full min-h-[50px] rounded-xl bg-[#8C001A] hover:bg-[#5E0011] text-white font-bold text-sm flex items-center justify-center gap-2.5 shadow-lg shadow-[#8C001A]/20 transition-all cursor-pointer"
                  >
                    <FaCalendarAlt className="text-[#C49B54]" />
                    <span>Confirm Appointment Request</span>
                    <FaArrowRight className="text-xs" />
                  </button>

                  <p className="text-[11px] text-center text-[#525B66]">
                    For critical trauma or cardiac emergency, call{" "}
                    <a href={HOSPITAL_INFO.emergencyTel} className="font-bold text-[#8C001A] underline">
                      {HOSPITAL_INFO.emergencyDisplay}
                    </a>{" "}
                    immediately.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AppointmentModal;
