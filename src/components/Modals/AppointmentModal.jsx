// Appointment request modal sending details via WhatsApp or Email without faking backend submission.
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaUserMd, FaVideo, FaAmbulance, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import departmentsData from "../../content/departments/departments.json";
import { DOCTORS } from "../../data/hospitalData";
import { SITE } from "../../content/site";

const AppointmentModal = ({ isOpen, onClose, initialDepartment = "", initialDoctor = "" }) => {
  const [visitType, setVisitType] = useState("In-Person OPD");
  const [department, setDepartment] = useState(initialDepartment || "Department of Cardiology");
  const [doctor, setDoctor] = useState(initialDoctor || "Any Available Specialist");
  const [dayChoice, setDayChoice] = useState("Today");
  const [slot, setSlot] = useState("10:00 AM – 12:30 PM");
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (initialDepartment) setDepartment(initialDepartment);
    setDoctor(initialDoctor || "Any Available Specialist");
  }, [initialDepartment, initialDoctor, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  const buildMessage = () =>
    `Appointment Request — ${SITE.hospitalName}\nName: ${patientName || "Not provided"}\nPhone: ${phone || "Not provided"}\nType: ${visitType}\nDepartment: ${department}\nDoctor: ${doctor}\nPreferred Window: ${dayChoice}, ${slot}`;

  const handleWhatsAppSend = (e) => {
    e.preventDefault();
    if (!patientName.trim() || !phone.trim()) return;
    const url = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(buildMessage())}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const mailtoUrl = `mailto:${SITE.email}?subject=${encodeURIComponent(
    `OPD Appointment Request - ${department}`
  )}&body=${encodeURIComponent(buildMessage())}`;

  const visitModes = [
    { id: "In-Person OPD", label: "In-Person OPD", icon: <FaUserMd /> },
    { id: "Video Consult", label: "Video Consult", icon: <FaVideo /> },
    { id: "Urgent Callback", label: "Urgent Callback", icon: <FaAmbulance /> },
  ];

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
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="w-full sm:max-w-xl bg-[#FAF8F5] rounded-t-[28px] sm:rounded-[28px] shadow-2xl border border-black/10 overflow-hidden max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sm:hidden flex justify-center pt-3 pb-1 bg-white">
              <span className="w-10 h-1 rounded-full bg-gray-300" />
            </div>

            <div className="bg-white px-5 sm:px-7 py-4 border-b border-black/8 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C001A]">
                  Patient Concierge · {SITE.city}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#0D1117] leading-tight">
                  Schedule Your Visit
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close appointment modal"
                className="w-10 h-10 rounded-full bg-[#FAF8F5] hover:bg-gray-200/70 text-[#0D1117] flex items-center justify-center cursor-pointer"
              >
                <FaTimes className="text-sm" />
              </button>
            </div>

            <form onSubmit={handleWhatsAppSend} className="p-5 sm:p-7 overflow-y-auto space-y-4">
              <div className="grid grid-cols-3 gap-2">
                {visitModes.map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setVisitType(mode.id)}
                    className={`min-h-[44px] px-2 py-2 rounded-xl text-[11px] sm:text-xs font-semibold flex flex-col sm:flex-row items-center justify-center gap-1.5 border cursor-pointer ${
                      visitType === mode.id
                        ? "bg-[#0D1117] text-white border-[#0D1117]"
                        : "bg-white text-[#525B66] border-black/10"
                    }`}
                  >
                    <span className={visitType === mode.id ? "text-[#C49B54]" : "text-[#8C001A]"}>{mode.icon}</span>
                    <span>{mode.label}</span>
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor="appt-dept" className="text-[11px] font-bold uppercase tracking-wider text-[#525B66]">
                    Medical Specialty
                  </label>
                  <select
                    id="appt-dept"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full min-h-[46px] bg-white border border-black/12 rounded-xl px-3.5 text-sm font-medium text-[#0D1117]"
                  >
                    {departmentsData.departments.map((d) => (
                      <option key={d.id} value={d.title}>{d.title}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label htmlFor="appt-doc" className="text-[11px] font-bold uppercase tracking-wider text-[#525B66]">
                    Preferred Specialist
                  </label>
                  <select
                    id="appt-doc"
                    value={doctor}
                    onChange={(e) => setDoctor(e.target.value)}
                    className="w-full min-h-[46px] bg-white border border-black/12 rounded-xl px-3.5 text-sm font-medium text-[#0D1117]"
                  >
                    <option value="Any Available Specialist">Any Available Specialist</option>
                    {DOCTORS.map((doc) => (
                      <option key={doc.name} value={doc.name}>{doc.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="grid grid-cols-3 gap-1.5">
                  {["Today", "Tomorrow", "This Week"].map((day) => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => setDayChoice(day)}
                      className={`min-h-[42px] rounded-xl text-xs font-semibold border cursor-pointer ${
                        dayChoice === day ? "bg-[#8C001A] text-white border-[#8C001A]" : "bg-white text-[#525B66] border-black/10"
                      }`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
                <select
                  aria-label="Preferred time slot"
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  className="w-full min-h-[42px] bg-white border border-black/12 rounded-xl px-3 text-xs font-semibold text-[#0D1117]"
                >
                  <option>10:00 AM – 12:30 PM</option>
                  <option>01:00 PM – 04:00 PM</option>
                  <option>04:30 PM – 07:30 PM</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  aria-label="Patient Full Name"
                  placeholder="Patient Full Name"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full min-h-[46px] bg-white border border-black/12 rounded-xl px-3.5 text-sm text-[#0D1117]"
                />
                <input
                  type="tel"
                  required
                  aria-label="Mobile Number"
                  placeholder="+91 98XXX XXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full min-h-[46px] bg-white border border-black/12 rounded-xl px-3.5 text-sm text-[#0D1117] tabular-nums"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <button
                  type="submit"
                  className="min-h-[48px] rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FaWhatsapp className="text-base" />
                  <span>Send via WhatsApp</span>
                </button>
                <a
                  href={mailtoUrl}
                  className="min-h-[48px] rounded-xl bg-[#0D1117] hover:bg-[#8C001A] text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2"
                >
                  <FaEnvelope className="text-xs text-[#E2C285]" />
                  <span>Send via Email</span>
                </a>
              </div>

              <p className="text-[11px] text-center text-[#525B66]">
                Or call our 24×7 desk directly:{" "}
                <a href={SITE.phoneHref} className="font-bold text-[#8C001A] underline tabular-nums">
                  {SITE.phoneDisplay}
                </a>
              </p>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AppointmentModal;
