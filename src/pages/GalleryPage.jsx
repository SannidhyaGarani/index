// Interactive photo gallery page with category tabs and lightbox viewer.
import React, { useState } from "react";
import PageHead from "../components/PageHead";
import PageBanner from "../components/PageBanner";
import Gallery from "../components/Gallery";
import pagesData from "../content/pages.json";
import { theme } from "../theme/theme";

const GalleryPage = () => {
  const [category, setCategory] = useState("All");
  const { gallery } = pagesData;
  const categories = ["All", "Campus", "Facilities", "Doctors", "Events"];

  const items = category === "All" ? gallery.items : gallery.items.filter((i) => i.category === category);

  return (
    <div className="bg-[#FAF8F5] min-h-screen font-sans">
      <PageHead title={gallery.pageTitle} description={gallery.metaDescription} />
      <PageBanner
        kicker={gallery.kicker}
        title={gallery.title}
        subtitle={gallery.subtitle}
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Gallery" }]}
      />

      <div className={`${theme.layout.container} ${theme.layout.sectionPadding} space-y-8`}>
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 min-h-[40px] px-4 rounded-full text-xs font-semibold border cursor-pointer ${
                category === cat ? "bg-[#0D1117] text-white border-[#0D1117]" : "bg-white text-[#525B66] border-black/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <Gallery items={items} />
      </div>
    </div>
  );
};

export default GalleryPage;
