import React from "react";
import { motion } from "framer-motion";
import {
  FaRibbon,
  FaStethoscope,
  FaUserMd,
  FaHeartbeat,
  FaHandshake,
  FaCheckCircle,
} from "react-icons/fa";

const WhyChooseUs = () => {
  const chooseUsCards = [
    {
      id: 1,
      badge: "50+ SPECIALTIES",
      icon: <FaStethoscope className="text-white text-xl" />,
      title: "COMPREHENSIVE SPECIALIZATION",
      description:
        "Index Super Speciality Hospital is renowned for clinical expertise in Cardiology, Neurology, Oncology, Orthopedics, and 50+ advanced super specialties.",
      bulletPoints: ["Cardiology & Cath Lab", "Neurology & Brain Surgery", "Oncology & Chemotherapy"],
    },
    {
      id: 2,
      badge: "200+ CONSULTANTS",
      icon: <FaUserMd className="text-white text-xl" />,
      title: "EXPERT MEDICAL TEAM",
      description:
        "Our team of 200+ senior doctors, surgeons, and dedicated nursing staff deliver world-class clinical care backed by decades of medical leadership.",
      bulletPoints: ["Renowned Surgeons", "Round-the-clock Resident Doctors", "Compassionate Nursing Care"],
    },
    {
      id: 3,
      badge: "PATIENT FIRST",
      icon: <FaHeartbeat className="text-white text-xl" />,
      title: "PATIENT CENTRIC APPROACH",
      description:
        "We ensure seamless, personalized, and attentive care that delivers superior clinical outcomes and builds lifelong trust at every stage of healing.",
      bulletPoints: ["Individual Care Plans", "Transparent Billing & Guidance", "24x7 Patient Helpdesk"],
    },
    {
      id: 4,
      badge: "COMMUNITY HEALTH",
      icon: <FaHandshake className="text-white text-xl" />,
      title: "COMMUNITY ENGAGEMENT",
      description:
        "We actively conduct free medical camps, health awareness drives, and rural healthcare programs to empower and serve the wider community.",
      bulletPoints: ["Free Health Camps", "Subsidized Rural Care", "Health Awareness Drives"],
    },
  ];

  return (
    <section className="w-full bg-gradient-to-b from-gray-50 via-white to-gray-50 py-8 md:py-12 font-sans relative overflow-hidden">
      
      {/* Background Lighting Orbs */}
      <div className="absolute top-10 left-1/4 w-80 h-80 bg-red-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-amber-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        
        {/* ================= COMMON PREMIUM SECTION TITLE ================= */}
        <div className="flex flex-col items-center justify-center text-center space-y-2">
          <div className="flex items-center gap-3">
            <span className="h-[1.5px] w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#A50000]" />
            <span className="inline-flex items-center gap-1.5 bg-red-50 border border-red-200/80 px-3.5 py-1 rounded-full text-[#A50000] text-[11px] font-black tracking-widest uppercase shadow-2xs">
              <FaRibbon className="text-xs" />
              <span>WHY CHOOSE US</span>
            </span>
            <span className="h-[1.5px] w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#A50000]" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black font-serif text-gray-900 tracking-tight leading-tight uppercase">
            TOP-NOTCH AND BUDGET-FRIENDLY <span className="text-[#A50000]">REMEDY FOR ILLNESSES</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 font-medium max-w-xl mx-auto leading-relaxed">
            Index Super Speciality Hospital stands tall with expert doctors, advanced technology, patient-focused treatment, and modern facilities.
          </p>
        </div>

        {/* ================= 4 FEATURE CARDS GRID ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {chooseUsCards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 * idx }}
              whileHover={{ y: -8, boxShadow: "0 20px 30px -10px rgba(165, 0, 0, 0.12)" }}
              className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-md hover:border-red-300 transition-all flex flex-col justify-between space-y-4 group cursor-default relative overflow-hidden"
            >
              <div className="flex items-center justify-between w-full">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#A50000] to-[#800000] text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform duration-300">
                  {card.icon}
                </div>
                <span className="text-[9px] font-black text-amber-600 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full tracking-wider uppercase">
                  {card.badge}
                </span>
              </div>

              <div className="space-y-1.5 text-left">
                <h3 className="font-extrabold text-gray-900 text-xs tracking-wider uppercase group-hover:text-[#A50000] transition-colors leading-tight">
                  {card.title}
                </h3>
                <span className="block h-[2px] w-8 bg-red-100 group-hover:w-16 group-hover:bg-[#A50000] transition-all duration-300" />
                <p className="text-[11px] text-gray-500 font-medium leading-relaxed pt-0.5">
                  {card.description}
                </p>
              </div>

              <div className="pt-2.5 border-t border-gray-100 space-y-1 text-left">
                {card.bulletPoints.map((pt, pIdx) => (
                  <div key={pIdx} className="flex items-center gap-1.5 text-[10px] font-semibold text-gray-700">
                    <FaCheckCircle className="text-[#A50000] text-[9px] shrink-0" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
