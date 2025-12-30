import React from 'react';
import companyLogo from '../assets/images/company_logo.svg';
import '../pages/HomePage.css';

const Footer = () => (
  <footer className="footer">
    <div className="container footer-content">
      <div className="footer-brand">
        <div className="footer-logo">
          <img src={companyLogo} alt="Logo" className="logo-icon-sm" />
          <span className="logo-text">Serenity Innovations</span>
        </div>
        <p className="footer-copy">© 2025 All rights reserved.</p>
      </div>
      <div className="footer-links">
        <div className="footer-col">
          <h4>Company</h4>
          <a href="#about">About</a>
          <a href="#">Careers</a>
          <a href="#">Press</a>
        </div>
        <div className="footer-col">
          <h4>Resources</h4>
          <a href="#blog">Blog</a>
          <a href="#">Help Center</a>
          <a href="#">Guidelines</a>
        </div>
        <div className="footer-col">
          <h4>Legal</h4>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
