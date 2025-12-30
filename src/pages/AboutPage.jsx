import React from 'react';
import CTA from '../components/sections/CTA';
import Team from '../components/sections/Team';
import Partners from '../components/sections/Partners';
import './HomePage.css';

const AboutPage = () => {
  return (
    <div className="page-container">
      <CTA />
      <Team />
      <Partners />
    </div>
  );
};

export default AboutPage;
