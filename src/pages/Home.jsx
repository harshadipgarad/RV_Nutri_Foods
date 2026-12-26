import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import ShopByBenefit from '../components/ShopByBenefit';
import FeatureSection from '../components/FeatureSection';
import CommitmentSection from '../components/CommitmentSection';
import DrinkNote from '../components/DrinkNote';
import ProductList from '../components/ProductList';

const Home = () => {
  return (
    <main>
      <Hero />

            <ProductList title="Our powders" subtitle="With Himalayan Turmeric | 100% Natural" />
      <ShopByBenefit />
      <DrinkNote />
      <FeatureSection />
      <CommitmentSection />
    </main>
  );
};

export default Home;
