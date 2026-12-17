// Dynamic page template for About, Leadership, Mission, Certificates, and Special School pages.
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaCalendarAlt, FaArrowRight, FaFilePdf, FaExternalLinkAlt } from "react-icons/fa";
import PageHead from "../components/PageHead";
import PageBanner from "../components/PageBanner";
import Card from "../components/Card";
import Gallery from "../components/Gallery";
import aboutData from "../content/about/about.json";
import pagesData from "../content/pages.json";
import { SITE } from "../content/site";
import { theme } from "../theme/theme";

const norm = (v = "") => "/" + v.replace(/^\/+|\/+$/g, "") + "/";

const SimplePage = ({ slug: propSlug, onOpenBooking }) => {
  const { pathname } = useLocation();
  const target = norm(propSlug || pathname);

  const allPages = [...aboutData.pages, pagesData.specialSchool];
  const content = allPages.find(
    (p) => norm(p.slug) === target || (p.aliases || []).some((a) => norm(a) === target)
  );

  if (!content) return null;

  const breadcrumbs = [{ label: "Home", to: "/" }, { label: content.title }];

  return (
    <div className="bg-[#FAF8F5] min-h-screen font-sans">
      <PageHead title={content.pageTitle} description={content.metaDescription} />
      <PageBanner
        kicker={content.kicker}
        title={content.title}
        subtitle={content.subtitle}
        breadcrumbs={breadcrumbs}
      />

      <div className={`${theme.layout.container} ${theme.layout.sectionPadding} space-y-10`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {content.image && (
            <div className="lg:col-span-4">
              <div className="rounded-[28px] overflow-hidden border border-black/8 bg-white shadow-sm">
                <img
                  src={content.image}
                  alt={content.imageAlt || content.title}
                  className="w-full max-h-[420px] object-cover object-top"
                />
              </div>
            </div>
          )}

          <div className={`${content.image ? "lg:col-span-8" : "lg:col-span-12"} space-y-5`}>
            {content.sections?.map((sec, idx) => (
              <Card key={idx} className="p-6 sm:p-8 space-y-3">
                {sec.heading && <h2 className="font-serif text-2xl sm:text-3xl text-[#0D1117]">{sec.heading}</h2>}
                {sec.paragraphs?.map((p, pIdx) => (
                  <p key={pIdx} className="text-xs sm:text-sm md:text-base text-[#525B66] leading-relaxed">
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-[#0D1117]/85 leading-relaxed">
                    {sec.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </Card>
            ))}

            {content.documents?.length > 0 && (
              <Card className="p-6 space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#8C001A]">
                  Official Certificates & PDF Documents
                </h2>
                <div className="flex flex-wrap gap-3">
                  {content.documents.map((doc) => (
                    <a
                      key={doc.url}
                      href={doc.url}
                      target="_blank"
                      rel="noreferrer"
                      className={theme.buttons.outline}
                    >
                      <FaFilePdf className="text-[#8C001A]" />
                      <span>{doc.label}</span>
                      <FaExternalLinkAlt className="text-[10px] text-[#525B66]" />
                    </a>
                  ))}
                </div>
              </Card>
            )}

            <div className="pt-1">
              <button type="button" onClick={() => onOpenBooking?.("")} className={theme.buttons.primary}>
                <FaCalendarAlt className="text-[#C49B54] text-xs" />
                <span>{SITE.ui.bookCta}</span>
              </button>
            </div>
          </div>
        </div>

        {content.gallery?.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-serif text-3xl text-[#0D1117]">Gallery & Highlights</h2>
            <Gallery items={content.gallery} />
          </section>
        )}

        {content.links?.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-black/8">
            {content.links.map((item) => (
              <Link
                key={item.to + item.label}
                to={item.to}
                className="bg-white rounded-2xl p-5 border border-black/8 hover:border-[#8C001A]/35 flex items-center justify-between gap-3 group"
              >
                <span className="text-sm font-bold text-[#0D1117] group-hover:text-[#8C001A]">{item.label}</span>
                <FaArrowRight className="text-xs text-[#8C001A] shrink-0" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SimplePage;
