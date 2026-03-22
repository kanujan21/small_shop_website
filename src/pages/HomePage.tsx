import React from 'react';
import HeroSection from '../components/organisms/HeroSection/HeroSection';
import ProductGrid from '../components/organisms/ProductGrid/ProductGrid';
import ContactSection from '../components/organisms/ContactSection/ContactSection';

const HomePage: React.FC = () => {
  return (
    <>
      <HeroSection />
      <ProductGrid />
      <ContactSection />
    </>
  );
};

export default HomePage;
