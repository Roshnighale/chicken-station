// client/src/pages/Home.js
// Assembles all homepage sections in order

import React from 'react';
import Hero        from '../components/Hero';
import MenuSection from '../components/MenuSection';
import Categories  from '../components/Categories';
import Deals       from '../components/Deals';
import Reviews     from '../components/Reviews';

const Home = () => {
  return (
    <>
      <Hero />
      <MenuSection />
      <Categories />
      <Deals />
      <Reviews />
    </>
  );
};

export default Home;
