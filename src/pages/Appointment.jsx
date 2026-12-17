// Full-page Book An Appointment page displaying doctors, departments, and WhatsApp/Email booking.
import React, { useState } from "react";
import { FaWhatsapp, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import PageHead from "../components/PageHead";
import PageBanner from "../components/PageBanner";
import Card from "../components/Card";
import DoctorCard from "../components/DoctorCard";
import departmentsData from "../content/departments/departments.json";
import pagesData from "../content/pages.json";
import { DOCTORS } from "../data/hospitalData";
import { SITE } from "../content/site";
import { theme } from "../theme/theme";

const AppointmentPage = ({ onOpenBooking }) => {
  const [department, setDepartment] = useState("Department of Cardiology");
  const [doctor, setDoctor] = useState("Any Available Specialist");
  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");

  const info = pagesData.appointment;
  const msg = `Appointment Request — ${SITE.hospitalName}\nPatient: ${patientName}\nPhone: ${phone}\nDepartment: ${department}\nDoctor: ${doctor}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!patientName.trim() || !phone.trim()) return;
    window.open(`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-[#FAF8F5] min-h-screen font-sans">
      <PageHead title={info.pageTitle} description={info.metaDescription} />
      <PageBanner
        kicker={info.kicker}
        title={info.title}
        subtitle={info.subtitle}
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Book An Appointment" }]}
      />

      <div className={`${theme.layout.container} ${theme.layout.sectionPadding} space-y-14`}>
        <Card className="p-6 sm:p-8 max-w-3xl space-y-5">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#0D1117]">Request an OPD Consultation</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <select
                aria-label="Select Department"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full min-h-[46px] bg-[#FAF8F5] border border-black/12 rounded-xl px-3.5 text-sm font-medium"
              >
                {departmentsData.departments.map((d) => (
                  <option key={d.id} value={d.title}>{d.title}</option>
                ))}
              </select>
              <select
                aria-label="Select Doctor"
                value={doctor}
                onChange={(e) => setDoctor(e.target.value)}
                className="w-full min-h-[46px] bg-[#FAF8F5] border border-black/12 rounded-xl px-3.5 text-sm font-medium"
              >
                <option value="Any Available Specialist">Any Available Specialist</option>
                {DOCTORS.map((d) => (
                  <option key={d.name} value={d.name}>{d.name} ({d.department})</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                placeholder="Patient Full Name *"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="w-full min-h-[46px] bg-[#FAF8F5] border border-black/12 rounded-xl px-4 text-sm"
              />
              <input
                type="tel"
                required
                placeholder="Mobile Number *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full min-h-[46px] bg-[#FAF8F5] border border-black/12 rounded-xl px-4 text-sm tabular-nums"
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="submit" className="min-h-[48px] px-6 rounded-full bg-[#15803D] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer">
                <FaWhatsapp className="text-base" />
                <span>Send via WhatsApp</span>
              </button>
              <a
                href={`mailto:${SITE.email}?subject=${encodeURIComponent("Appointment Request")}&body=${encodeURIComponent(msg)}`}
                className={theme.buttons.dark}
              >
                <FaEnvelope className="text-[#C49B54] text-xs" />
                <span>Send via Email</span>
              </a>
              <a href={SITE.phoneHref} className={theme.buttons.outline}>
                <FaPhoneAlt className="text-[#8C001A] text-xs" />
                <span className="tabular-nums">{SITE.phoneDisplay}</span>
              </a>
            </div>
          </form>
        </Card>

        <section className="space-y-6">
          <h2 className="font-serif text-3xl text-[#0D1117]">Senior Specialists</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DOCTORS.map((doc) => (
              <DoctorCard key={doc.name} doctor={doc} onBook={onOpenBooking} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AppointmentPage;
