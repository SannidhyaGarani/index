import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaStethoscope,
  FaHeartbeat,
  FaBrain,
  FaBone,
  FaEye,
  FaUserMd,
  FaArrowRight,
  FaLungs,
  FaMicroscope,
  FaSyringe,
} from "react-icons/fa";

const DepartmentsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Urology",
    "IVF",
    "Pediatrics",
    "Dermatology",
    "ENT",
    "Eye Care",
    "Orthopedics",
    "Neurology",
  ];

  const departments = [
    { id: 1, name: "Cardiology Department", category: "Cardiology", icon: <FaHeartbeat /> },
    { id: 2, name: "ENT Department", category: "ENT", icon: <FaStethoscope /> },
    { id: 3, name: "General Medicine", category: "All", icon: <FaUserMd /> },
    { id: 4, name: "Neurology Department", category: "Neurology", icon: <FaBrain /> },
    { id: 5, name: "Orthopedics Department", category: "Orthopedics", icon: <FaBone /> },
    { id: 6, name: "Ophthalmology Department", category: "Eye Care", icon: <FaEye /> },
    { id: 7, name: "Dermatology Department", category: "Dermatology", icon: <FaMicroscope /> },
    { id: 8, name: "Urology Department", category: "Urology", icon: <FaSyringe /> },
  ];

  const filtered =
    selectedCategory === "All"
      ? departments
      : departments.filter(
          (d) => d.category.toLowerCase() === selectedCategory.toLowerCase() || d.name.toLowerCase().includes(selectedCategory.toLowerCase())
        );

  return (
    <section id="departments" className="w-full bg-gradient-to-b from-gray-50 via-white to-gray-50 py-12 md:py-16 font-sans relative overflow-hidden">
      
      {/* Background Orbs */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-red-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* ================= COMMON PREMIUM SECTION TITLE ================= */}
        <div className="flex flex-col items-center justify-center text-center space-y-2">
          <div className="flex items-center gap-3">
            <span className="h-[1.5px] w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#A50000]" />
            <span className="inline-flex items-center gap-1.5 bg-red-50 border border-red-200/80 px-3.5 py-1 rounded-full text-[#A50000] text-[11px] font-black tracking-widest uppercase shadow-2xs">
              <FaStethoscope className="text-xs" />
              <span>SPECIALITIES & SERVICES</span>
            </span>
            <span className="h-[1.5px] w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#A50000]" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black font-serif text-gray-900 tracking-tight leading-tight uppercase">
            OUR MEDICAL <span className="text-[#A50000]">DEPARTMENTS</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 font-medium max-w-xl mx-auto leading-relaxed">
            Index Super Speciality Hospital provides advanced medical care through a wide range of specialized clinical departments.
          </p>
        </div>

        {/* ================= INTERACTIVE CATEGORY FILTER PILLS ================= */}
        <div className="flex items-center justify-center flex-wrap gap-2 max-w-3xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                selectedCategory === cat
                  ? "bg-[#A50000] text-white border-[#A50000] shadow-md scale-105"
                  : "bg-white text-gray-700 border-gray-200 hover:bg-red-50 hover:text-[#A50000] hover:border-red-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ================= 8 DEPARTMENT CARDS GRID (WITH BLANK IMAGE FRAMES) ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((dept, idx) => (
            <motion.div
              key={dept.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.05 * idx }}
              whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(165, 0, 0, 0.12)" }}
              className="bg-white rounded-3xl overflow-hidden border border-gray-200/80 shadow-md hover:border-red-300 transition-all flex flex-col group cursor-pointer"
            >
              {/* Blank Image Placeholder Frame (as requested: "leave images blank") */}
              <div className="w-full h-40 bg-gradient-to-br from-red-950 via-[#800000] to-gray-900 relative flex items-center justify-center p-4 overflow-hidden">
                <div className="absolute inset-0 bg-black/20 pointer-events-none" />
                <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 text-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-amber-400 group-hover:text-gray-950 transition-all duration-300">
                  {dept.icon}
                </div>
              </div>

              {/* Department Name & Details */}
              <div className="p-5 text-center flex-1 flex flex-col justify-between space-y-3">
                <h3 className="font-extrabold text-gray-900 text-sm tracking-wide group-hover:text-[#A50000] transition-colors">
                  {dept.name}
                </h3>
                <span className="block h-[2px] w-8 bg-red-100 mx-auto group-hover:w-16 group-hover:bg-[#A50000] transition-all duration-300" />
                <span className="text-[11px] font-bold text-[#A50000] flex items-center justify-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Explore Department</span>
                  <FaArrowRight className="text-[9px]" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ================= VIEW ALL DEPARTMENTS CTA ================= */}
        <div className="text-center pt-2">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#all-departments"
            className="inline-flex items-center gap-2 bg-[#A50000] hover:bg-[#800000] text-white font-extrabold text-xs sm:text-sm px-7 py-3 rounded-full shadow-lg hover:shadow-xl transition-all border border-red-700/30 uppercase tracking-wider cursor-pointer"
          >
            <span>View All Departments</span>
            <FaArrowRight className="text-amber-300 text-xs" />
          </motion.a>
        </div>

      </div>
    </section>
  );
};

export default DepartmentsSection;
