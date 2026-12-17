// Single dynamic component rendering any department page from src/content/departments/departments.json.
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaCalendarAlt, FaCheckCircle, FaPhoneAlt, FaWhatsapp, FaEnvelope, FaArrowRight } from "react-icons/fa";
import PageHead from "../components/PageHead";
import PageBanner from "../components/PageBanner";
import Card from "../components/Card";
import DoctorCard from "../components/DoctorCard";
import departmentsData from "../content/departments/departments.json";
import { SITE } from "../content/site";
import { theme } from "../theme/theme";

const normalizeSlug = (value = "") => "/" + value.replace(/^\/+|\/+$/g, "") + "/";

const DepartmentPage = ({ slug: propSlug, onOpenBooking }) => {
  const { pathname } = useLocation();
  const targetSlug = normalizeSlug(propSlug || pathname);
  const allDepartments = departmentsData.departments || [];
  const department = allDepartments.find((d) => normalizeSlug(d.slug) === targetSlug);

  if (!department) return null;

  const relatedDepartments = allDepartments
    .filter((d) => d.id !== department.id)
    .slice(0, 3);

  const breadcrumbs = [
    { label: "Home", to: "/" },
    { label: "Departments", to: "/other/" },
    { label: department.title },
  ];

  return (
    <div className="bg-[#FAF8F5] min-h-screen font-sans">
      <PageHead
        title={department.pageTitle || `${department.title} | ${SITE.hospitalName}`}
        description={department.metaDescription || department.intro}
      />
      <PageBanner
        kicker={`${department.kicker} · ${department.category}`}
        title={department.title}
        subtitle={department.badge}
        breadcrumbs={breadcrumbs}
      />

      <div className={`${theme.layout.container} ${theme.layout.sectionPadding} space-y-12 sm:space-y-16`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {department.image && (
            <div className="lg:col-span-5">
              <div className="relative rounded-[28px] overflow-hidden bg-white border border-black/8 shadow-[0_18px_40px_rgba(13,17,23,0.08)]">
                <img
                  src={department.image}
                  alt={department.imageAlt || department.title}
                  className="w-full h-[260px] sm:h-[360px] object-cover"
                />
                {department.badge && (
                  <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-[#0D1117] text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-xs">
                    {department.badge}
                  </span>
                )}
              </div>
            </div>
          )}

          <div className={`${department.image ? "lg:col-span-7" : "lg:col-span-12"} space-y-6`}>
            {department.intro && (
              <p className="text-sm sm:text-base text-[#0D1117]/90 leading-relaxed font-medium">
                {department.intro}
              </p>
            )}

            {department.paragraphs?.length > 0 && (
              <Card className="p-5 sm:p-7 space-y-4">
                {department.paragraphs.map((text, idx) => (
                  <p key={idx} className="text-xs sm:text-sm text-[#525B66] leading-relaxed">
                    {text}
                  </p>
                ))}
              </Card>
            )}

            {department.highlights?.length > 0 && (
              <Card className="p-5 sm:p-6 space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C001A]">
                  Key Clinical Focus
                </h2>
                <ul className="space-y-2.5">
                  {department.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-[#0D1117]">
                      <FaCheckCircle className="text-[#8C001A] text-sm mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {department.museumItems?.length > 0 && (
              <Card className="p-5 sm:p-6 space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C001A]">
                  Pathology Museum Collections
                </h2>
                <div className="flex flex-wrap gap-2">
                  {department.museumItems.map((specimen) => (
                    <span
                      key={specimen}
                      className="px-3 py-1.5 rounded-full bg-[#FAF8F5] border border-black/8 text-xs font-semibold text-[#0D1117]"
                    >
                      {specimen}
                    </span>
                  ))}
                </div>
              </Card>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenBooking?.(department.title)}
                className={theme.buttons.primary}
              >
                <FaCalendarAlt className="text-[#C49B54] text-xs" />
                <span>{SITE.ui.bookCta}</span>
              </button>
              <a href={SITE.phoneHref} className={theme.buttons.outline}>
                <FaPhoneAlt className="text-[#8C001A] text-xs" />
                <span className="tabular-nums">{department.phone || SITE.phoneDisplay}</span>
              </a>
              <a href={SITE.whatsappHref} target="_blank" rel="noreferrer" className={theme.buttons.outline}>
                <FaWhatsapp className="text-[#15803D] text-sm" />
                <span>WhatsApp Desk</span>
              </a>
              {department.email && (
                <a href={`mailto:${department.email}`} className={theme.buttons.outline}>
                  <FaEnvelope className="text-[#8C001A] text-xs" />
                  <span>{department.email}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {department.doctors?.length > 0 && (
          <section className="space-y-6 pt-4 border-t border-black/8">
            <div className="space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C001A]">
                Department Faculty & Consultants
              </p>
              <h2 className="font-serif text-3xl text-[#0D1117]">
                Doctors — {department.title}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {department.doctors.map((doctor) => (
                <DoctorCard key={doctor.name} doctor={doctor} onBook={onOpenBooking} />
              ))}
            </div>
          </section>
        )}

        <section className="space-y-4 pt-6 border-t border-black/8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C001A]">
              Explore Other Departments
            </h2>
            <Link to="/other/" className="text-xs font-bold text-[#0D1117] hover:text-[#8C001A] inline-flex items-center gap-1.5">
              <span>View All {allDepartments.length} Departments</span>
              <FaArrowRight className="text-[10px]" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedDepartments.map((rel) => (
              <Link
                key={rel.id}
                to={rel.slug}
                className="bg-white rounded-2xl p-5 border border-black/8 hover:border-[#8C001A]/35 transition-all flex items-start justify-between gap-3 group"
              >
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#8C001A]">
                    {rel.category}
                  </p>
                  <p className="text-sm font-bold text-[#0D1117] group-hover:text-[#8C001A] mt-0.5">
                    {rel.title}
                  </p>
                  <p className="text-xs text-[#525B66] mt-1 line-clamp-2">{rel.shortDesc}</p>
                </div>
                <FaArrowRight className="text-xs text-[#525B66] group-hover:text-[#8C001A] mt-1 shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default DepartmentPage;
