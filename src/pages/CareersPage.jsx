// Careers page linking to the official Malwanchal University portal and listing open medical wings.
import React from "react";
import { FaExternalLinkAlt, FaCheckCircle, FaEnvelope } from "react-icons/fa";
import PageHead from "../components/PageHead";
import PageBanner from "../components/PageBanner";
import Card from "../components/Card";
import pagesData from "../content/pages.json";
import { SITE } from "../content/site";
import { theme } from "../theme/theme";

const CareersPage = () => {
  const { careers } = pagesData;

  return (
    <div className="bg-[#FAF8F5] min-h-screen font-sans">
      <PageHead title={careers.pageTitle} description={careers.metaDescription} />
      <PageBanner
        kicker={careers.kicker}
        title={careers.title}
        subtitle={careers.subtitle}
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Careers" }]}
      />

      <div className={`${theme.layout.container} ${theme.layout.sectionPadding} grid grid-cols-1 lg:grid-cols-12 gap-8 items-start`}>
        <div className="lg:col-span-5">
          <div className="rounded-[28px] overflow-hidden border border-black/8 bg-white">
            <img src={careers.image} alt={careers.imageAlt} className="w-full h-[280px] sm:h-[360px] object-cover" />
          </div>
        </div>
        <div className="lg:col-span-7 space-y-6">
          <Card className="p-6 sm:p-8 space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#0D1117]">Clinical & Academic Opportunities</h2>
            <p className="text-xs sm:text-sm text-[#525B66] leading-relaxed">
              Apply through the official Index Group / Malwanchal University recruitment portal or send your CV directly to our HR desk.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {careers.departmentsHiring.map((dept) => (
                <li key={dept} className="flex items-start gap-2 text-xs sm:text-sm text-[#0D1117]">
                  <FaCheckCircle className="text-[#8C001A] mt-0.5 shrink-0" />
                  <span>{dept}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={careers.portalUrl} target="_blank" rel="noreferrer" className={theme.buttons.primary}>
                <span>Apply on Official Career Portal</span>
                <FaExternalLinkAlt className="text-xs" />
              </a>
              <a href={`mailto:${SITE.email}?subject=Career%20Application`} className={theme.buttons.outline}>
                <FaEnvelope className="text-[#8C001A] text-xs" />
                <span>{SITE.email}</span>
              </a>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CareersPage;
