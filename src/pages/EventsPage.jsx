// Events & News Release page displaying clinical stories, Hindi outreach highlights, and press clippings.
import React from "react";
import { useLocation } from "react-router-dom";
import PageHead from "../components/PageHead";
import PageBanner from "../components/PageBanner";
import Card from "../components/Card";
import Gallery from "../components/Gallery";
import pagesData from "../content/pages.json";
import { NEWS_STORIES } from "../data/hospitalData";
import { theme } from "../theme/theme";

const EventsPage = () => {
  const { pathname } = useLocation();
  const isNewsRelease = pathname.includes("news-release");
  const meta = isNewsRelease ? pagesData.newsRelease : pagesData.events;

  return (
    <div className="bg-[#FAF8F5] min-h-screen font-sans">
      <PageHead title={meta.pageTitle} description={meta.metaDescription} />
      <PageBanner
        kicker={meta.kicker}
        title={meta.title}
        subtitle={meta.subtitle}
        breadcrumbs={[{ label: "Home", to: "/" }, { label: meta.title }]}
      />

      <div className={`${theme.layout.container} ${theme.layout.sectionPadding} space-y-12`}>
        {isNewsRelease ? (
          <Gallery items={pagesData.newsRelease.pressClippings} />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {NEWS_STORIES.map((story) => (
                <Card key={story.id} className="overflow-hidden flex flex-col">
                  <div className="h-56 overflow-hidden">
                    <img src={story.image} alt={story.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6 space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C001A]">
                      {story.category} · {story.date}
                    </span>
                    <h2 className="font-serif text-2xl text-[#0D1117] leading-snug">{story.title}</h2>
                    <p className="text-xs sm:text-sm text-[#525B66] leading-relaxed">{story.excerpt}</p>
                  </div>
                </Card>
              ))}
            </div>

            <section className="space-y-4">
              <h2 className="font-serif text-3xl text-[#0D1117]">Community Outreach & Hospital Events</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {pagesData.events.highlights.map((ev) => (
                  <Card key={ev.title} className="overflow-hidden">
                    <img src={ev.image} alt={ev.title} className="w-full h-48 object-cover" />
                    <div className="p-4 space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C001A]">{ev.category}</span>
                      <h3 className="text-sm font-bold text-[#0D1117] leading-snug">{ev.title}</h3>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
};

export default EventsPage;
