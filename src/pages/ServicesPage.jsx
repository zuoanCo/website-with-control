import React from 'react';
import Features from '../components/sections/Features';
import Process from '../components/sections/Process';
import Stats from '../components/sections/Stats';
import './HomePage.css';

const ServicesPage = () => {
  return (
    <div className="page-container">
      <Features />
      <Process />
      <Stats />
    </div>
  );
};

export default ServicesPage;
