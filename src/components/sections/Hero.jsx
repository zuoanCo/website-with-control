import React from 'react';
import { motion } from 'framer-motion';
import heroBg from '../../assets/images/hero_bg.svg';
import heroImage from '../../assets/images/hero_image.svg';

const Hero = () => (
  <section id="home" className="hero-section" style={{ backgroundImage: `url(${heroBg})` }}>
    <div className="container hero-container">
      <div className="hero-text">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-title"
        >
          Elevate Your Experience
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="hero-subtitle"
        >
          Explore a harmonious blend of tradition and modernity, where every detail reflects a commitment to excellence and innovation. Join us in a journey that transcends the ordinary.
        </motion.p>
      </div>
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="hero-image-wrapper"
      >
        <img src={heroImage} alt="Hero Visual" className="hero-visual" />
      </motion.div>
    </div>
  </section>
);

export default Hero;
