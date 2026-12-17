import React from "react";
import Hero from "./Hero";
import AboutSection from "./AboutSection";
import AccreditationSection from "./AccreditationSection";
import WhyChooseUs from "./WhyChooseUs";
import PhilosophySection from "./PhilosophySection";
import DepartmentsSection from "./DepartmentsSection";
import DoctorsSection from "./DoctorsSection";
import NewsSection from "./NewsSection";
import GallerySection from "./GallerySection";

const Home = ({ onOpenBooking }) => {
  return (
    <div className="w-full bg-[#FAF8F5] overflow-hidden">
      <Hero onOpenBooking={onOpenBooking} />
      <AboutSection onOpenBooking={onOpenBooking} />
      <AccreditationSection />
      <DepartmentsSection onOpenBooking={onOpenBooking} />
      <DoctorsSection onOpenBooking={onOpenBooking} />
      <WhyChooseUs onOpenBooking={onOpenBooking} />
      <PhilosophySection onOpenBooking={onOpenBooking} />
      <GallerySection />
      <NewsSection onOpenBooking={onOpenBooking} />
    </div>
  );
};

export default Home;
