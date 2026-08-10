import React from 'react';
import Hero from './Hero';
import AboutSection from './AboutSection';
import AccreditationSection from './AccreditationSection';
import WhyChooseUs from './WhyChooseUs';
import PhilosophySection from './PhilosophySection';
import DepartmentsSection from './DepartmentsSection';
import NewsSection from './NewsSection';
import GallerySection from './GallerySection';

const Home = () => {
  return (
    <div className="w-full bg-white overflow-hidden">
      <Hero />
      <AboutSection />
      <AccreditationSection />
      <WhyChooseUs />
      <PhilosophySection />
      <DepartmentsSection />
      <NewsSection />
      <GallerySection />
    </div>
  );
};

export default Home;
