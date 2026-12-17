// Dynamic template for both Government Schemes directories and individual Hospital Scheme pages.
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaCalendarAlt, FaCheckCircle, FaPhoneAlt, FaArrowRight, FaFilePdf, FaExternalLinkAlt } from "react-icons/fa";
import PageHead from "../components/PageHead";
import PageBanner from "../components/PageBanner";
import Card from "../components/Card";
import schemesData from "../content/schemes/schemes.json";
import pagesData from "../content/pages.json";
import { SITE } from "../content/site";
import { theme } from "../theme/theme";

const norm = (v = "") => "/" + v.replace(/^\/+|\/+$/g, "") + "/";

const SchemePage = ({ slug: propSlug, onOpenBooking }) => {
  const { pathname } = useLocation();
  const target = norm(propSlug || pathname);

  const directory = schemesData.directories.find((d) => norm(d.slug) === target);
  const scheme = schemesData.schemes.find((s) => norm(s.slug) === target);

  if (directory) {
    const cards = directory.schemeSlugs.map((slug) => {
      if (norm(slug) === norm(pagesData.specialSchool.slug)) {
        return {
          slug: pagesData.specialSchool.slug,
          title: pagesData.specialSchool.title,
          subtitle: pagesData.specialSchool.subtitle,
          image: pagesData.specialSchool.image,
        };
      }
      return schemesData.schemes.find((s) => norm(s.slug) === norm(slug));
    }).filter(Boolean);

    return (
      <div className="bg-[#FAF8F5] min-h-screen font-sans">
        <PageHead title={directory.pageTitle} description={directory.metaDescription} />
        <PageBanner
          kicker={directory.kicker}
          title={directory.title}
          subtitle={directory.subtitle}
          breadcrumbs={[{ label: "Home", to: "/" }, { label: directory.title }]}
        />
        <div className={`${theme.layout.container} ${theme.layout.sectionPadding} grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`}>
          {cards.map((item) => (
            <Link
              key={item.slug}
              to={item.slug}
              className="bg-white rounded-3xl overflow-hidden border border-black/8 hover:border-[#8C001A]/35 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group"
            >
              <div>
                {item.image && (
                  <div className="h-48 overflow-hidden bg-[#0D1117]">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                )}
                <div className="p-5 space-y-1.5">
                  <h2 className="font-serif text-2xl text-[#0D1117] group-hover:text-[#8C001A]">{item.title}</h2>
                  <p className="text-xs text-[#525B66] line-clamp-2">{item.subtitle}</p>
                </div>
              </div>
              <div className="px-5 pb-5 pt-2 flex items-center justify-between text-xs font-bold text-[#8C001A]">
                <span>View Scheme Details</span>
                <FaArrowRight className="text-[10px]" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  if (!scheme) return null;

  return (
    <div className="bg-[#FAF8F5] min-h-screen font-sans">
      <PageHead title={scheme.pageTitle} description={scheme.metaDescription} />
      <PageBanner
        kicker={scheme.kicker}
        title={scheme.title}
        subtitle={scheme.subtitle}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Government Schemes", to: "/government-schemes/" },
          { label: scheme.title },
        ]}
      />

      <div className={`${theme.layout.container} ${theme.layout.sectionPadding} space-y-10`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {scheme.image && (
            <div className="lg:col-span-5">
              <div className="rounded-[28px] overflow-hidden border border-black/8 bg-white shadow-sm">
                <img src={scheme.image} alt={scheme.imageAlt || scheme.title} className="w-full h-[260px] sm:h-[340px] object-cover" />
              </div>
            </div>
          )}

          <div className={`${scheme.image ? "lg:col-span-7" : "lg:col-span-12"} space-y-5`}>
            <Card className="p-6 sm:p-7 space-y-4">
              {scheme.paragraphs.map((text, idx) => (
                <p key={idx} className="text-xs sm:text-sm md:text-base text-[#525B66] leading-relaxed">
                  {text}
                </p>
              ))}
            </Card>

            {scheme.eligibility?.length > 0 && (
              <Card className="p-5 sm:p-6 space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C001A]">
                  Scheme Coverage & Highlights
                </h2>
                <ul className="space-y-2">
                  {scheme.eligibility.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0D1117]">
                      <FaCheckCircle className="text-[#8C001A] text-sm mt-0.5 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {scheme.documents?.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {scheme.documents.map((doc) => (
                  <a key={doc.url} href={doc.url} target="_blank" rel="noreferrer" className={theme.buttons.outline}>
                    <FaFilePdf className="text-[#8C001A]" />
                    <span>{doc.label}</span>
                    <FaExternalLinkAlt className="text-[10px] text-[#525B66]" />
                  </a>
                ))}
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-1">
              <button type="button" onClick={() => onOpenBooking?.(scheme.title)} className={theme.buttons.primary}>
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
      </div>
    </div>
  );
};

export default SchemePage;
