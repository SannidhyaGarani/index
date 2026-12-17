// Homepage departments showcase reading dynamically from departments.json and linking to inner pages.
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowRight, FaCalendarAlt } from "react-icons/fa";
import departmentsData from "../../../content/departments/departments.json";

const DepartmentsSection = ({ onOpenBooking }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const allDepartments = departmentsData.departments;

  const categories = ["All", "Super Speciality", "Clinical & Surgical", "Diagnostics & Lab", "Pre-Clinical & Academic"];

  const filtered =
    selectedCategory === "All"
      ? allDepartments.slice(0, 10)
      : allDepartments.filter((d) => d.category === selectedCategory);

  return (
    <section id="departments" className="w-full bg-[#FAF8F5] py-14 sm:py-20 lg:py-24 font-sans">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 xl:px-8 space-y-8 sm:space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[1px] w-6 bg-[#8C001A]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8C001A]">
                Centers of Excellence
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0D1117] leading-[1.08] tracking-tight">
              Our Medical Departments —{" "}
              <span className="italic text-[#8C001A]">comprehensive specialized care.</span>
            </h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 min-h-[38px] px-4 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                  selectedCategory === cat
                    ? "bg-[#0D1117] text-white border-[#0D1117] shadow-sm"
                    : "bg-white text-[#525B66] border-black/10 hover:border-[#8C001A]/40 hover:text-[#0D1117]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0">
          {filtered.map((dept, idx) => (
            <motion.article
              key={dept.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
              className="snap-start shrink-0 w-[80vw] sm:w-auto bg-white rounded-3xl overflow-hidden border border-black/8 shadow-[0_8px_24px_rgba(13,17,23,0.04)] hover:shadow-[0_18px_40px_rgba(13,17,23,0.09)] hover:border-[#8C001A]/25 transition-all flex flex-col justify-between group"
            >
              <div>
                <Link to={dept.slug} className="block relative h-44 sm:h-48 overflow-hidden bg-[#0D1117]">
                  <img
                    src={dept.image}
                    alt={dept.imageAlt || dept.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/75 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-[#0D1117] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-xs">
                    {dept.badge}
                  </span>
                </Link>

                <div className="p-5 space-y-2.5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8C001A]">
                    {dept.category}
                  </p>
                  <Link to={dept.slug}>
                    <h3 className="font-serif text-xl sm:text-2xl text-[#0D1117] leading-snug group-hover:text-[#8C001A] transition-colors">
                      {dept.title}
                    </h3>
                  </Link>
                  <p className="text-xs text-[#525B66] leading-relaxed line-clamp-2">{dept.shortDesc}</p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 border-t border-black/5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onOpenBooking?.(dept.title)}
                  className="text-xs font-bold text-[#8C001A] hover:text-[#5E0011] inline-flex items-center gap-1.5 cursor-pointer py-1"
                >
                  <FaCalendarAlt className="text-[10px]" />
                  <span>Book Consultation</span>
                </button>
                <Link
                  to={dept.slug}
                  aria-label={`View ${dept.title}`}
                  className="w-8 h-8 rounded-full bg-[#FAF8F5] group-hover:bg-[#8C001A] text-[#0D1117] group-hover:text-white flex items-center justify-center transition-colors"
                >
                  <FaArrowRight className="text-[10px]" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
          <p className="sm:hidden text-center text-[11px] font-medium text-[#525B66]">
            Swipe horizontally to explore departments →
          </p>
          <Link
            to="/other/"
            className="min-h-[44px] px-6 rounded-full bg-[#0D1117] hover:bg-[#8C001A] text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors sm:ml-auto"
          >
            <span>View All {allDepartments.length} Departments</span>
            <FaArrowRight className="text-[10px] text-[#C49B54]" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DepartmentsSection;
