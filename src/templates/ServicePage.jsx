// Dynamic template for all Hospital Services, Diagnostics, Wards, Emergency, and Technology pages.
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaCalendarAlt, FaCheckCircle, FaArrowRight, FaPhoneAlt } from "react-icons/fa";
import PageHead from "../components/PageHead";
import PageBanner from "../components/PageBanner";
import Card from "../components/Card";
import Gallery from "../components/Gallery";
import servicesData from "../content/services/services.json";
import { SITE } from "../content/site";
import { theme } from "../theme/theme";

const norm = (v = "") => "/" + v.replace(/^\/+|\/+$/g, "") + "/";

const ServicePage = ({ slug: propSlug, onOpenBooking }) => {
  const { pathname } = useLocation();
  const target = norm(propSlug || pathname);

  const content = servicesData.pages.find(
    (p) => norm(p.slug) === target || (p.aliases || []).some((a) => norm(a) === target)
  );

  if (!content) return null;

  const breadcrumbs = [
    { label: "Home", to: "/" },
    { label: "Facilities & Services", to: "/hospital-services/" },
    { label: content.title },
  ];

  return (
    <div className="bg-[#FAF8F5] min-h-screen font-sans">
      <PageHead title={content.pageTitle} description={content.metaDescription} />
      <PageBanner
        kicker={content.kicker}
        title={content.title}
        subtitle={content.subtitle}
        breadcrumbs={breadcrumbs}
      />

      <div className={`${theme.layout.container} ${theme.layout.sectionPadding} space-y-12`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {content.image && (
            <div className="lg:col-span-5">
              <div className="rounded-[28px] overflow-hidden border border-black/8 bg-white shadow-sm">
                <img
                  src={content.image}
                  alt={content.imageAlt || content.title}
                  className="w-full h-[260px] sm:h-[340px] object-cover"
                />
              </div>
            </div>
          )}

          <div className={`${content.image ? "lg:col-span-7" : "lg:col-span-12"} space-y-5`}>
            {content.paragraphs?.map((text, idx) => (
              <p key={idx} className="text-sm sm:text-base text-[#525B66] leading-relaxed">
                {text}
              </p>
            ))}

            <div className="flex flex-wrap gap-3 pt-1">
              <button type="button" onClick={() => onOpenBooking?.(content.title)} className={theme.buttons.primary}>
                <FaCalendarAlt className="text-[#C49B54] text-xs" />
                <span>{SITE.ui.bookCta}</span>
              </button>
              <a href={SITE.phoneHref} className={theme.buttons.outline}>
                <FaPhoneAlt className="text-[#8C001A] text-xs" />
                <span className="tabular-nums">{SITE.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {content.techCards?.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {content.techCards.map((tech) => (
              <Card key={tech.title} className="overflow-hidden flex flex-col justify-between group">
                <div className="h-44 overflow-hidden bg-[#0D1117]">
                  <img
                    src={tech.image}
                    alt={tech.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-5 space-y-1.5">
                  <h2 className="font-serif text-xl text-[#0D1117]">{tech.title}</h2>
                  <p className="text-xs text-[#525B66] leading-relaxed">{tech.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        )}

        {content.items?.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {content.items.map((item) => (
              <Card key={typeof item === "string" ? item : item.title} className="p-4 sm:p-5 flex items-start gap-3">
                <FaCheckCircle className="text-[#8C001A] text-sm mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs sm:text-sm font-bold text-[#0D1117]">
                    {typeof item === "string" ? item : item.title}
                  </p>
                  {typeof item !== "string" && item.desc && (
                    <p className="text-xs text-[#525B66] mt-1 leading-relaxed">{item.desc}</p>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}

        {content.gallery?.length > 0 && <Gallery items={content.gallery} />}

        {content.relatedLinks?.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-6 border-t border-black/8">
            {content.relatedLinks.map((link) => (
              <Link
                key={link.to + link.label}
                to={link.to}
                className="bg-white rounded-2xl p-4 border border-black/8 hover:border-[#8C001A]/35 flex items-center justify-between gap-2 text-sm font-bold text-[#0D1117] group"
              >
                <span className="group-hover:text-[#8C001A]">{link.label}</span>
                <FaArrowRight className="text-xs text-[#8C001A]" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ServicePage;
