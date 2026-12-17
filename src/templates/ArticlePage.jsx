// Reusable template for hospital news articles and press releases.
import React from "react";
import { Link } from "react-router-dom";
import { FaCalendarAlt, FaArrowLeft } from "react-icons/fa";
import PageHead from "../components/PageHead";
import PageBanner from "../components/PageBanner";
import Gallery from "../components/Gallery";
import { SITE } from "../content/site";
import { theme } from "../theme/theme";

const ArticlePage = ({ content, onOpenBooking }) => {
  if (!content) return null;
  const {
    pageTitle,
    metaDescription,
    breadcrumbs = [],
    category = "News & Updates",
    date,
    title,
    image,
    imageAlt,
    paragraphs = [],
    gallery = [],
    backTo = "/#news",
  } = content;

  return (
    <div className="bg-[#FAF8F5] min-h-screen font-sans">
      <PageHead title={pageTitle || `${title} | ${SITE.hospitalName}`} description={metaDescription || paragraphs[0]} />
      <PageBanner kicker={category} title={title} subtitle={date} breadcrumbs={breadcrumbs} />

      <article className={`${theme.layout.container} ${theme.layout.sectionPadding} max-w-4xl space-y-8`}>
        {image && (
          <div className="rounded-[28px] overflow-hidden border border-black/8 bg-white shadow-sm">
            <img src={image} alt={imageAlt || title} className="w-full max-h-[480px] object-cover" />
          </div>
        )}

        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-black/8 space-y-5">
          {paragraphs.map((para, idx) => (
            <p key={idx} className="text-sm sm:text-base text-[#0D1117]/85 leading-relaxed">
              {para}
            </p>
          ))}
        </div>

        {gallery.length > 0 && <Gallery items={gallery} />}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-black/8">
          <Link to={backTo} className={theme.buttons.outline}>
            <FaArrowLeft className="text-xs" />
            <span>Back to News</span>
          </Link>
          <button type="button" onClick={() => onOpenBooking?.("")} className={theme.buttons.primary}>
            <FaCalendarAlt className="text-[#C49B54] text-xs" />
            <span>{SITE.ui.bookCta}</span>
          </button>
        </div>
      </article>
    </div>
  );
};

export default ArticlePage;
