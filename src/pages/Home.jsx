import React from 'react';
import Hero from '../components/Hero';
import FeaturedCollections from '../components/FeaturedCollections';
import BestSellers from '../components/BestSellers';
import BrandStory from '../components/BrandStory';
import Testimonials from '../components/Testimonials';
import SectionDivider from '../components/SectionDivider';

const Home = () => {
  return (
    <div className="transition-colors duration-300">
      {/* Sections use their own backgrounds but this ensures a root fallback */}
      <Hero />
      <SectionDivider variant="gradient" />
      <FeaturedCollections />
      <SectionDivider variant="decorative" />
      <BestSellers />
      <SectionDivider variant="gradient" />
      <BrandStory />
      <SectionDivider variant="decorative" />
      <Testimonials />
    </div>
  );
};

export default Home;

