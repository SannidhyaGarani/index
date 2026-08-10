import React from "react";
import { motion } from "framer-motion";
import {
  FaImages,
  FaHospital,
  FaProcedures,
  FaMicroscope,
  FaAmbulance,
  FaUserMd,
  FaHeartbeat,
  FaSearchPlus,
} from "react-icons/fa";

const GallerySection = () => {
  const galleryItems = [
    { id: 1, title: "Super Speciality Building Campus", category: "Infrastructure", icon: <FaHospital /> },
    { id: 2, name: "Advanced Modular Operation Theater", category: "Surgical Suite", icon: <FaProcedures /> },
    { id: 3, name: "3T MRI & 128-Slice CT Imaging Center", category: "Diagnostics", icon: <FaMicroscope /> },
    { id: 4, name: "24x7 Critical Care ICU Trauma Room", category: "Emergency Care", icon: <FaHeartbeat /> },
    { id: 5, name: "Specialist OPD Consultation Rooms", category: "Clinical OPD", icon: <FaUserMd /> },
    { id: 6, name: "24x7 Emergency Ambulance Fleet", category: "Trauma Fleet", icon: <FaAmbulance /> },
    { id: 7, name: "Automated NABL Certified Pathology Lab", category: "Pathology", icon: <FaMicroscope /> },
    { id: 8, name: "In-Patient Luxury Deluxe Care Ward", category: "Patient Rooms", icon: <FaProcedures /> },
  ];

  return (
    <section className="w-full bg-gradient-to-b from-gray-50 via-white to-gray-50 py-12 md:py-16 font-sans relative overflow-hidden">
      
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* ================= COMMON PREMIUM SECTION TITLE ================= */}
        <div className="flex flex-col items-center justify-center text-center space-y-2">
          <div className="flex items-center gap-3">
            <span className="h-[1.5px] w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#A50000]" />
            <span className="inline-flex items-center gap-1.5 bg-red-50 border border-red-200/80 px-3.5 py-1 rounded-full text-[#A50000] text-[11px] font-black tracking-widest uppercase shadow-2xs">
              <FaImages className="text-xs" />
              <span>FACILITIES & CAMPUS</span>
            </span>
            <span className="h-[1.5px] w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#A50000]" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black font-serif text-gray-900 tracking-tight leading-tight uppercase">
            GALLERY <span className="text-[#A50000]">HIGHLIGHTS</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 font-medium max-w-xl mx-auto leading-relaxed">
            Explore our latest hospital facilities, advanced medical infrastructure, and clinical achievements.
          </p>
        </div>

        {/* ================= 8 GALLERY CARDS GRID (WITH BLANK IMAGE FRAMES) ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.05 * idx }}
              whileHover={{ y: -6 }}
              className="group relative rounded-3xl overflow-hidden shadow-lg border border-gray-200/80 bg-gradient-to-br from-red-950 via-[#7E0000] to-gray-900 h-56 flex flex-col justify-between p-5 cursor-pointer"
            >
              {/* Overlay Dark Blur */}
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors pointer-events-none" />

              {/* Top Tag & Zoom Icon */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="text-[9px] font-black text-amber-300 bg-black/40 border border-white/20 px-2.5 py-1 rounded-full uppercase tracking-wider backdrop-blur-md">
                  {item.category}
                </span>
                <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white flex items-center justify-center text-xs group-hover:scale-110 group-hover:bg-amber-400 group-hover:text-gray-950 transition-all">
                  <FaSearchPlus />
                </div>
              </div>

              {/* Center Blank Frame Icon */}
              <div className="relative z-10 flex items-center justify-center py-2">
                <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 text-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
              </div>

              {/* Bottom Title */}
              <div className="relative z-10 text-center">
                <h4 className="font-extrabold text-white text-xs tracking-wide leading-tight group-hover:text-amber-200 transition-colors">
                  {item.title || item.name}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default GallerySection;
