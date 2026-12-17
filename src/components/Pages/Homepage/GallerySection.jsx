import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaExpand, FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { CAMPUS_GALLERY } from "../../../data/hospitalData";

const GallerySection = () => {
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const openItem = lightboxIdx !== null ? CAMPUS_GALLERY[lightboxIdx] : null;

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowLeft") {
        setLightboxIdx((i) => (i === 0 ? CAMPUS_GALLERY.length - 1 : i - 1));
      }
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) => (i === CAMPUS_GALLERY.length - 1 ? 0 : i + 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx]);

  const prev = (e) => {
    e.stopPropagation();
    setLightboxIdx((i) => (i === 0 ? CAMPUS_GALLERY.length - 1 : i - 1));
  };

  const next = (e) => {
    e.stopPropagation();
    setLightboxIdx((i) => (i === CAMPUS_GALLERY.length - 1 ? 0 : i + 1));
  };

  return (
    <section id="gallery" className="w-full bg-[#FAF8F5] py-14 sm:py-20 lg:py-24 font-sans">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 xl:px-8 space-y-8 sm:space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[1px] w-6 bg-[#8C001A]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8C001A]">
                Infrastructure & Campus
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0D1117] leading-[1.08] tracking-tight">
              Inside our <span className="italic text-[#8C001A]">clinical suites.</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#525B66] max-w-sm">
            Tap any facility photograph to inspect our modular operating theaters, 3T MRI wing, and ICU architecture.
          </p>
        </div>

        {/* Mobile: Snap-Scroll Photo Deck | Desktop: 4-Col Architectural Grid */}
        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 pb-2 sm:pb-0">
          {CAMPUS_GALLERY.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
              className="snap-start shrink-0 w-[78vw] sm:w-auto text-left group relative rounded-3xl overflow-hidden bg-[#0D1117] h-64 sm:h-64 border border-black/8 shadow-sm hover:shadow-xl transition-all cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/90 via-[#0D1117]/20 to-transparent" />

              {/* Top Category & Expand Pill */}
              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                <span className="bg-black/55 backdrop-blur-md text-[#E2C285] border border-white/15 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                  {item.category}
                </span>
                <span className="w-8 h-8 rounded-full bg-white/90 text-[#0D1117] flex items-center justify-center text-[11px] opacity-90 group-hover:scale-110 transition-transform">
                  <FaExpand />
                </span>
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="font-serif text-xl leading-tight">{item.title}</h3>
                <p className="text-[11px] text-white/75 mt-1 line-clamp-1">{item.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* ================= LIGHTBOX VIEWER ================= */}
      <AnimatePresence>
        {openItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={openItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0D1117]/92 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setLightboxIdx(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-4xl bg-[#0D1117] rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/10] bg-black">
                <img
                  src={openItem.image}
                  alt={openItem.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close lightbox"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center border border-white/20 cursor-pointer"
                >
                  <FaTimes className="text-sm" />
                </button>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center border border-white/20 cursor-pointer"
                >
                  <FaChevronLeft className="text-xs" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center border border-white/20 cursor-pointer"
                >
                  <FaChevronRight className="text-xs" />
                </button>
              </div>
              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-white">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C49B54]">
                    {openItem.category}
                  </span>
                  <h3 className="font-serif text-2xl mt-0.5">{openItem.title}</h3>
                  <p className="text-xs text-white/70 mt-0.5">{openItem.caption}</p>
                </div>
                <span className="text-xs text-white/50 tabular-nums shrink-0">
                  {lightboxIdx + 1} / {CAMPUS_GALLERY.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
