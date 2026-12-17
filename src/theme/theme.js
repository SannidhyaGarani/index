// Central design tokens for colours, fonts, containers, buttons, and cards.
export const theme = {
  colors: {
    alabaster: "#FAF8F5",
    white: "#FFFFFF",
    obsidian: "#0D1117",
    crimson: "#8C001A",
    crimsonDeep: "#5E0011",
    crimsonHover: "#A60020",
    champagne: "#C49B54",
    champagneLight: "#E2C285",
    mutedInk: "#525B66",
    whatsapp: "#15803D",
  },
  fonts: {
    heading: "font-serif",
    body: "font-sans",
  },
  layout: {
    container: "max-w-[1400px] mx-auto px-4 sm:px-6 xl:px-8",
    sectionPadding: "py-12 sm:py-16 lg:py-20",
  },
  cards: {
    light: "bg-white rounded-3xl border border-black/8 shadow-[0_8px_24px_rgba(13,17,23,0.04)]",
    alabaster: "bg-[#FAF8F5] rounded-3xl border border-black/8",
    dark: "bg-white/[0.04] rounded-[28px] border border-white/12",
  },
  buttons: {
    primary:
      "min-h-[46px] px-6 rounded-full bg-[#8C001A] hover:bg-[#5E0011] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer",
    dark:
      "min-h-[46px] px-6 rounded-full bg-[#0D1117] hover:bg-[#8C001A] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer",
    outline:
      "min-h-[46px] px-5 rounded-full bg-white hover:bg-[#FAF8F5] border border-black/12 text-[#0D1117] text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer",
  },
};
