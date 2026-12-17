// Dynamic directory page displaying all 19 medical departments from departments.json with filter & search.
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaCalendarAlt, FaSearch, FaUserMd } from "react-icons/fa";
import PageHead from "../components/PageHead";
import PageBanner from "../components/PageBanner";
import departmentsData from "../content/departments/departments.json";
import { SITE } from "../content/site";
import { theme } from "../theme/theme";

const DepartmentsPage = ({ onOpenBooking }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const { directory, departments } = departmentsData;
  const categories = ["All", "Super Speciality", "Clinical & Surgical", "Diagnostics & Lab", "Pre-Clinical & Academic"];

  const filtered = departments.filter((dept) => {
    const matchCategory = selectedCategory === "All" || dept.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      dept.title.toLowerCase().includes(q) ||
      dept.shortDesc.toLowerCase().includes(q) ||
      dept.category.toLowerCase().includes(q);
    return matchCategory && matchQuery;
  });

  const breadcrumbs = [{ label: "Home", to: "/" }, { label: "All Departments" }];

  return (
    <div className="bg-[#FAF8F5] min-h-screen font-sans">
      <PageHead title={directory.pageTitle} description={directory.metaDescription} />
      <PageBanner
        kicker={directory.kicker}
        title={directory.title}
        subtitle={directory.subtitle}
        breadcrumbs={breadcrumbs}
      />

      <div className={`${theme.layout.container} ${theme.layout.sectionPadding} space-y-8`}>
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 min-h-[40px] px-4 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#0D1117] text-white border-[#0D1117]"
                    : "bg-white text-[#525B66] border-black/10 hover:border-[#8C001A]/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-[#8C001A]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter departments..."
              aria-label="Filter departments"
              className="w-full min-h-[42px] bg-white border border-black/10 rounded-full pl-9 pr-4 text-xs sm:text-sm text-[#0D1117] focus:outline-none focus:border-[#8C001A]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filtered.map((dept) => (
            <article
              key={dept.id}
              className="bg-white rounded-3xl overflow-hidden border border-black/8 shadow-[0_8px_24px_rgba(13,17,23,0.04)] hover:shadow-[0_18px_40px_rgba(13,17,23,0.09)] hover:border-[#8C001A]/25 transition-all flex flex-col justify-between group"
            >
              <div>
                <Link to={dept.slug} className="block relative h-48 overflow-hidden bg-[#0D1117]">
                  <img
                    src={dept.image}
                    alt={dept.imageAlt || dept.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/75 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-[#0D1117] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                    {dept.category}
                  </span>
                  {dept.doctors?.length > 0 && (
                    <span className="absolute bottom-3 right-3 bg-[#0D1117]/85 text-[#E2C285] text-[10px] font-bold px-2.5 py-1 rounded-full inline-flex items-center gap-1">
                      <FaUserMd className="text-[9px]" />
                      <span>{dept.doctors.length} Doctors</span>
                    </span>
                  )}
                </Link>

                <div className="p-5 space-y-2">
                  <Link to={dept.slug}>
                    <h2 className="font-serif text-2xl text-[#0D1117] group-hover:text-[#8C001A] transition-colors leading-snug">
                      {dept.title}
                    </h2>
                  </Link>
                  <p className="text-xs sm:text-sm text-[#525B66] leading-relaxed line-clamp-3">
                    {dept.shortDesc}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-black/5 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onOpenBooking?.(dept.title)}
                  className="text-xs font-bold text-[#8C001A] hover:text-[#5E0011] inline-flex items-center gap-1.5 cursor-pointer py-1"
                >
                  <FaCalendarAlt className="text-[10px]" />
                  <span>{SITE.ui.bookCta}</span>
                </button>
                <Link
                  to={dept.slug}
                  className="text-xs font-bold text-[#0D1117] hover:text-[#8C001A] inline-flex items-center gap-1.5"
                >
                  <span>Explore</span>
                  <FaArrowRight className="text-[10px]" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="bg-white rounded-3xl p-8 text-center border border-black/8">
            <p className="font-serif text-2xl text-[#0D1117]">No departments match "{query}"</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("All");
              }}
              className="mt-3 text-xs font-bold text-[#8C001A] underline cursor-pointer"
            >
              Show all {departments.length} departments
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DepartmentsPage;
