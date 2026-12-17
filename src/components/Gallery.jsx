// Reusable responsive photo gallery with a keyboard-accessible lightbox modal.
import React, { useState, useEffect } from "react";
import { FaExpand, FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Gallery = ({ items = [] }) => {
  const [activeIndex, setActiveIndex] = useState(null);
  const current = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowLeft") setActiveIndex((i) => (i === 0 ? items.length - 1 : i - 1));
      if (e.key === "ArrowRight") setActiveIndex((i) => (i === items.length - 1 ? 0 : i + 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, items.length]);

  if (!items || items.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {items.map((item, idx) => (
          <button
            key={item.image + idx}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="text-left group relative rounded-3xl overflow-hidden bg-[#0D1117] h-60 border border-black/8 shadow-sm hover:shadow-xl transition-all cursor-pointer"
          >
            <img
              src={item.image}
              alt={item.title || "Hospital facility image"}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/85 via-[#0D1117]/15 to-transparent" />
            <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
              {item.category && (
                <span className="bg-black/55 backdrop-blur-md text-[#E2C285] border border-white/15 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                  {item.category}
                </span>
              )}
              <span className="w-8 h-8 rounded-full bg-white/90 text-[#0D1117] flex items-center justify-center text-[11px] ml-auto">
                <FaExpand />
              </span>
            </div>
            {(item.title || item.caption) && (
              <div className="absolute bottom-4 left-4 right-4 text-white">
                {item.title && <h3 className="font-serif text-xl leading-tight">{item.title}</h3>}
                {item.caption && <p className="text-[11px] text-white/75 mt-1 line-clamp-1">{item.caption}</p>}
              </div>
            )}
          </button>
        ))}
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title || "Gallery viewer"}
          className="fixed inset-0 z-50 bg-[#0D1117]/92 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="w-full max-w-4xl bg-[#0D1117] rounded-3xl overflow-hidden border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-black">
              <img src={current.image} alt={current.title || "Gallery photo"} className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center border border-white/20 cursor-pointer"
              >
                <FaTimes className="text-sm" />
              </button>
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((i) => (i === 0 ? items.length - 1 : i - 1))}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center border border-white/20 cursor-pointer"
                  >
                    <FaChevronLeft className="text-xs" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((i) => (i === items.length - 1 ? 0 : i + 1))}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center border border-white/20 cursor-pointer"
                  >
                    <FaChevronRight className="text-xs" />
                  </button>
                </>
              )}
            </div>
            {(current.title || current.caption) && (
              <div className="p-5 flex items-center justify-between gap-4 text-white">
                <div>
                  {current.title && <h4 className="font-serif text-2xl">{current.title}</h4>}
                  {current.caption && <p className="text-xs text-white/70 mt-0.5">{current.caption}</p>}
                </div>
                <span className="text-xs text-white/50 tabular-nums shrink-0">
                  {activeIndex + 1} / {items.length}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Gallery;
