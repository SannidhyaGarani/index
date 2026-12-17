// Reusable inner-page hero banner with breadcrumb navigation and title.
import React from "react";
import { Link } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";
import { theme } from "../theme/theme";

const PageBanner = ({ kicker, title, subtitle, breadcrumbs = [] }) => {
  return (
    <section className="w-full bg-[#0D1117] text-white border-b border-white/10 font-sans">
      <div className={`${theme.layout.container} py-10 sm:py-14 lg:py-16 space-y-4`}>
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-white/65">
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb.label}>
                {idx > 0 && <FaChevronRight className="text-[9px] text-white/35 shrink-0" />}
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-[#E2C285] transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#E2C285] font-semibold">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        {kicker && (
          <div className="inline-flex items-center gap-2.5">
            <span className="h-[1px] w-6 bg-[#C49B54]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C49B54]">
              {kicker}
            </span>
          </div>
        )}

        <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] text-white leading-[1.06] tracking-tight">
          {title}
        </h1>

        {subtitle && (
          <p className="text-xs sm:text-sm lg:text-base text-white/75 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
};

export default PageBanner;
