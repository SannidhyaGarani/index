// Dedicated Contact Us page with campus address, maps link, helplines, and WhatsApp/Email enquiry.
import React, { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock, FaWhatsapp } from "react-icons/fa";
import PageHead from "../components/PageHead";
import PageBanner from "../components/PageBanner";
import Card from "../components/Card";
import pagesData from "../content/pages.json";
import { SITE } from "../content/site";
import { theme } from "../theme/theme";

const ContactPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [message, setMessage] = useState("");

  const info = pagesData.contact;

  const buildMsg = () =>
    `Enquiry — ${SITE.hospitalName}\nName: ${name}\nEmail: ${email}\nMobile: ${mobile}\nMessage: ${message}`;

  const handleWhatsApp = (e) => {
    e.preventDefault();
    if (!name.trim() || !mobile.trim()) return;
    window.open(`https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(buildMsg())}`, "_blank", "noopener,noreferrer");
  };

  const mailtoHref = `mailto:${SITE.email}?subject=${encodeURIComponent("Hospital Enquiry")}&body=${encodeURIComponent(buildMsg())}`;

  return (
    <div className="bg-[#FAF8F5] min-h-screen font-sans">
      <PageHead title={info.pageTitle} description={info.metaDescription} />
      <PageBanner
        kicker={info.kicker}
        title={info.title}
        subtitle={info.subtitle}
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Contact Us" }]}
      />

      <div className={`${theme.layout.container} ${theme.layout.sectionPadding} grid grid-cols-1 lg:grid-cols-12 gap-8`}>
        <div className="lg:col-span-5 space-y-4">
          <Card className="p-6 space-y-5">
            <h2 className="font-serif text-2xl text-[#0D1117]">Hospital Address & Helplines</h2>
            <div className="space-y-4 text-xs sm:text-sm text-[#525B66]">
              <a href={SITE.mapsUrl} target="_blank" rel="noreferrer" className="flex items-start gap-3 hover:text-[#0D1117]">
                <FaMapMarkerAlt className="text-[#8C001A] text-base mt-0.5 shrink-0" />
                <span>{SITE.address}</span>
              </a>
              <a href={SITE.phoneHref} className="flex items-center gap-3 font-bold text-[#0D1117] tabular-nums">
                <FaPhoneAlt className="text-[#8C001A] shrink-0" />
                <span>{SITE.phoneDisplay}</span>
              </a>
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 hover:text-[#0D1117]">
                <FaEnvelope className="text-[#8C001A] shrink-0" />
                <span>{SITE.email} · {SITE.marketingEmail}</span>
              </a>
              <div className="flex items-start gap-3">
                <FaClock className="text-[#8C001A] mt-0.5 shrink-0" />
                <span>{SITE.opdHours}</span>
              </div>
            </div>
            <a href={SITE.mapsUrl} target="_blank" rel="noreferrer" className={theme.buttons.dark}>
              Open in Google Maps
            </a>
          </Card>
        </div>

        <div className="lg:col-span-7">
          <Card className="p-6 sm:p-8 space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#0D1117]">Send Us an Enquiry</h2>
            <form onSubmit={handleWhatsApp} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full min-h-[46px] bg-[#FAF8F5] border border-black/10 rounded-xl px-4 text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder="E-Mail *"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full min-h-[46px] bg-[#FAF8F5] border border-black/10 rounded-xl px-4 text-sm"
                />
              </div>
              <input
                type="tel"
                required
                placeholder="Mobile No. *"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="w-full min-h-[46px] bg-[#FAF8F5] border border-black/10 rounded-xl px-4 text-sm tabular-nums"
              />
              <textarea
                rows={4}
                placeholder="Message *"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-[#FAF8F5] border border-black/10 rounded-xl p-4 text-sm"
              />
              <div className="flex flex-wrap gap-3">
                <button type="submit" className="min-h-[48px] px-6 rounded-full bg-[#15803D] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer">
                  <FaWhatsapp className="text-base" />
                  <span>Send via WhatsApp</span>
                </button>
                <a href={mailtoHref} className={theme.buttons.dark}>
                  <FaEnvelope className="text-[#C49B54] text-xs" />
                  <span>Send via Email</span>
                </a>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
