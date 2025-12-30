import React from 'react';
import Pricing from '../components/sections/Pricing';
import FAQ from '../components/sections/FAQ';
import './HomePage.css';

const PricingPage = () => {
  return (
    <div className="page-container">
      <Pricing />
      <FAQ />
    </div>
  );
};

export default PricingPage;
