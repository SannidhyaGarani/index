import React from "react";
import { motion } from "framer-motion";
import {
  FaNewspaper,
  FaCalendarAlt,
  FaArrowRight,
  FaUserNurse,
  FaHeartbeat,
  FaRobot,
  FaHandHoldingMedical,
} from "react-icons/fa";

const NewsSection = () => {
  const newsItems = [
    {
      id: 1,
      category: "HIGH-RISK CARE",
      date: "July 05, 2026",
      title:
        "Index Super Speciality Hospital Successfully Saves Mother and Baby in a Rare High-Risk Pregnancy Case",
      excerpt:
        "A multidisciplinary team of obstetricians and neonatologists successfully managed a critical high-risk pregnancy with advanced ICU support.",
      icon: <FaHeartbeat />,
    },
    {
      id: 2,
      category: "CASHLESS SCHEME",
      date: "June 01, 2026",
      title:
        "PM Relief Scheme Becomes a Lifeline for Road Accident Victims: Index Super Speciality Hospital Provides Cashless Treatment to Over 225 Patients",
      excerpt:
        "Emergency trauma units deliver zero-cost emergency surgeries and life-saving treatments under the central relief initiative.",
      icon: <FaHandHoldingMedical />,
    },
    {
      id: 3,
      category: "INNOVATION",
      date: "June 01, 2026",
      title:
        "Index Super Speciality Hospital Launches Madhya Pradesh's First Integrative Medicine Department",
      excerpt:
        "Combining modern evidence-based surgical medicine with holistic wellness therapies for comprehensive patient recovery.",
      icon: <FaUserNurse />,
    },
    {
      id: 4,
      category: "ROBOTIC SURGERY",
      date: "May 15, 2026",
      title:
        "Robotic Knee Replacement Gives Farmer a New Lease on Life at Index Super Speciality Hospital",
      excerpt:
        "Advanced robotic-assisted joint replacement surgery achieves sub-millimeter precision, enabling same-day mobility.",
      icon: <FaRobot />,
    },
  ];

  return (
    <section className="w-full bg-gradient-to-b from-white via-red-50/20 to-white py-12 md:py-16 font-sans relative overflow-hidden">
      
      {/* Background Lighting Orbs */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-red-100/30 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-amber-100/20 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* ================= COMMON PREMIUM SECTION TITLE ================= */}
        <div className="flex flex-col items-center justify-center text-center space-y-2">
          <div className="flex items-center gap-3">
            <span className="h-[1.5px] w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#A50000]" />
            <span className="inline-flex items-center gap-1.5 bg-red-50 border border-red-200/80 px-3.5 py-1 rounded-full text-[#A50000] text-[11px] font-black tracking-widest uppercase shadow-2xs">
              <FaNewspaper className="text-xs" />
              <span>MEDIA & PRESS</span>
            </span>
            <span className="h-[1.5px] w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#A50000]" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black font-serif text-gray-900 tracking-tight leading-tight uppercase">
            LATEST <span className="text-[#A50000]">NEWS & UPDATES</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 font-medium max-w-xl mx-auto leading-relaxed">
            Latest updates and medical breakthroughs from our public relations and healthcare research departments.
          </p>
        </div>

        {/* ================= 4 LUXURY NEWS CARDS GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {newsItems.map((news, idx) => (
            <motion.article
              key={news.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 * idx }}
              whileHover={{ y: -8, boxShadow: "0 25px 30px -10px rgba(165, 0, 0, 0.12)" }}
              className="bg-white rounded-3xl overflow-hidden border border-gray-200/80 shadow-lg hover:border-red-300 transition-all flex flex-col justify-between group cursor-pointer"
            >
              {/* Blank Image Frame with Dark Red Gradient & Icon Placeholder */}
              <div className="w-full h-44 bg-gradient-to-br from-red-950 via-[#800000] to-gray-900 relative flex items-center justify-center p-4 overflow-hidden">
                <div className="absolute inset-0 bg-black/20 pointer-events-none" />
                <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 text-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-amber-400 group-hover:text-gray-950 transition-all">
                  {news.icon}
                </div>
                
                {/* Category Pill Tag */}
                <span className="absolute top-3 left-3 bg-[#A50000] text-white text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                  {news.category}
                </span>
              </div>

              {/* News Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2 text-left">
                  <div className="flex items-center gap-1.5 text-[11px] text-[#A50000] font-bold">
                    <FaCalendarAlt className="text-amber-500" />
                    <span>{news.date}</span>
                  </div>

                  <h3 className="font-extrabold text-gray-900 text-sm leading-snug group-hover:text-[#A50000] transition-colors line-clamp-3">
                    {news.title}
                  </h3>

                  <p className="text-xs text-gray-500 font-medium leading-relaxed line-clamp-2">
                    {news.excerpt}
                  </p>
                </div>

                {/* Read Story Link */}
                <div className="pt-3 border-t border-gray-100 flex items-center gap-1 text-xs font-black text-[#A50000] group-hover:translate-x-1 transition-transform">
                  <span>Read Full Story</span>
                  <FaArrowRight className="text-[10px]" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default NewsSection;
