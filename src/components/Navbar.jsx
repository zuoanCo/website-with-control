import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { IconMenu, IconClose } from '@douyinfe/semi-icons';
import companyLogo from '../assets/images/company_logo.svg';
import '../pages/HomePage.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <div className="logo-section">
          <img src={companyLogo} alt="Serenity Logo" className="logo-icon" />
          <span className="logo-text">Serenity Innovations</span>
        </div>
        
        <button className="mobile-menu-btn" onClick={toggleMenu}>
          {isOpen ? <IconClose size="large" /> : <IconMenu size="large" />}
        </button>

        <div className={`menu-items ${isOpen ? 'active' : ''}`}>
          <Link to="/" className="menu-link" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/about" className="menu-link" onClick={() => setIsOpen(false)}>About Us</Link>
          <Link to="/services" className="menu-link" onClick={() => setIsOpen(false)}>Services</Link>
          <Link to="/blog" className="menu-link" onClick={() => setIsOpen(false)}>Blog</Link>
          <Link to="/pricing" className="menu-link" onClick={() => setIsOpen(false)}>Pricing</Link>
          <Link to="/contact" className="menu-link" onClick={() => setIsOpen(false)}>Contact</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
