import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowRight, FaTimes, FaCalendarAlt } from "react-icons/fa";
import { NEWS_STORIES } from "../../../data/hospitalData";

const NewsSection = ({ onOpenBooking }) => {
  const [selectedStory, setSelectedStory] = useState(null);

  useEffect(() => {
    if (!selectedStory) return;
    const onKey = (e) => {
      if (e.key === "Escape") setSelectedStory(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedStory]);

  const leadStory = NEWS_STORIES[0];
  const secondaryStories = NEWS_STORIES.slice(1);

  return (
    <section id="news" className="w-full bg-white py-14 sm:py-20 lg:py-24 font-sans border-t border-black/6">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 xl:px-8 space-y-8 sm:space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[1px] w-6 bg-[#8C001A]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8C001A]">
                Clinical Journal & Press
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0D1117] leading-[1.08] tracking-tight">
              Milestones & <span className="italic text-[#8C001A]">medical breakthroughs.</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#525B66] max-w-sm">
            Verified clinical outcomes, cashless trauma initiatives, and innovation across Index Hospital.
          </p>
        </div>

        {/* Asymmetric Editorial Journal Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          {/* Lead Featured Story */}
          <article
            onClick={() => setSelectedStory(leadStory)}
            className="lg:col-span-6 group bg-[#FAF8F5] rounded-[28px] overflow-hidden border border-black/8 hover:border-[#8C001A]/30 transition-all cursor-pointer flex flex-col justify-between"
          >
            <div className="relative h-56 sm:h-72 overflow-hidden">
              <img
                src={leadStory.image}
                alt={leadStory.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <span className="absolute top-4 left-4 bg-[#8C001A] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                {leadStory.category}
              </span>
            </div>
            <div className="p-5 sm:p-7 space-y-3">
              <div className="flex items-center gap-2 text-xs text-[#525B66]">
                <span>{leadStory.date}</span>
                <span>·</span>
                <span>{leadStory.readTime}</span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#0D1117] leading-snug group-hover:text-[#8C001A] transition-colors">
                {leadStory.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#525B66] leading-relaxed">
                {leadStory.excerpt}
              </p>
              <div className="pt-2 inline-flex items-center gap-2 text-xs font-bold text-[#8C001A]">
                <span>Read Clinical Case</span>
                <FaArrowRight className="text-[10px] group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </article>

          {/* Secondary Hairline List */}
          <div className="lg:col-span-6 divide-y divide-black/10 border-y border-black/10 flex flex-col justify-between">
            {secondaryStories.map((story) => (
              <article
                key={story.id}
                onClick={() => setSelectedStory(story)}
                className="py-5 sm:py-6 flex items-center gap-4 sm:gap-5 group cursor-pointer"
              >
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover shrink-0 border border-black/8 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="min-w-0 space-y-1.5 flex-1">
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="font-bold uppercase tracking-wider text-[#8C001A]">
                      {story.category}
                    </span>
                    <span className="text-gray-300">·</span>
                    <span className="text-[#525B66]">{story.date}</span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#0D1117] leading-snug group-hover:text-[#8C001A] transition-colors line-clamp-2">
                    {story.title}
                  </h3>
                  <p className="text-xs text-[#525B66] line-clamp-2 hidden sm:block">
                    {story.excerpt}
                  </p>
                </div>
                <div className="hidden sm:flex w-9 h-9 rounded-full bg-[#FAF8F5] group-hover:bg-[#8C001A] text-[#0D1117] group-hover:text-white items-center justify-center shrink-0 transition-colors">
                  <FaArrowRight className="text-[10px]" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* ================= ARTICLE READER MODAL ================= */}
      <AnimatePresence>
        {selectedStory && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedStory.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0D1117]/75 backdrop-blur-md flex items-end sm:items-center justify-center sm:p-4"
            onClick={() => setSelectedStory(null)}
          >
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="w-full sm:max-w-2xl bg-[#FAF8F5] rounded-t-[28px] sm:rounded-[28px] overflow-hidden shadow-2xl border border-black/10 max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-52 sm:h-64 shrink-0">
                <img
                  src={selectedStory.image}
                  alt={selectedStory.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/80 via-transparent to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedStory(null)}
                  aria-label="Close story"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/55 text-white flex items-center justify-center backdrop-blur-md cursor-pointer"
                >
                  <FaTimes className="text-sm" />
                </button>
                <span className="absolute bottom-4 left-5 bg-[#8C001A] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  {selectedStory.category}
                </span>
              </div>

              <div className="p-5 sm:p-7 overflow-y-auto space-y-4">
                <p className="text-xs text-[#525B66]">
                  {selectedStory.date} · {selectedStory.readTime}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#0D1117] leading-tight">
                  {selectedStory.title}
                </h3>
                <div className="space-y-3 text-sm text-[#525B66] leading-relaxed">
                  {selectedStory.body.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
                <div className="pt-3 border-t border-black/8 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[#0D1117]">
                    Need specialist consultation?
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedStory(null);
                      onOpenBooking?.("");
                    }}
                    className="min-h-[42px] px-5 rounded-full bg-[#8C001A] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <FaCalendarAlt className="text-[#C49B54]" />
                    <span>Schedule OPD Visit</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default NewsSection;
