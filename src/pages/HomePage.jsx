import React from 'react';
import Hero from '../components/sections/Hero';
import Partners from '../components/sections/Partners';
import Stats from '../components/sections/Stats';
import CTA from '../components/sections/CTA';
import Features from '../components/sections/Features';
import Process from '../components/sections/Process';
import Blog from '../components/sections/Blog';
import Reviews from '../components/sections/Reviews';
import Team from '../components/sections/Team';
import Pricing from '../components/sections/Pricing';
import FAQ from '../components/sections/FAQ';
import Contact from '../components/sections/Contact';
import './HomePage.css';

const HomePage = () => {
  return (
    <>
      <Hero />
      <Partners />
      <Stats />
      <CTA />
      <Features />
      <Process />
      <Blog />
      <Reviews />
      <Team />
      <Pricing />
      <FAQ />
      <Contact />
    </>
  );
};

export default HomePage;
