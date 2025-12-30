import React from 'react';
import { Link } from 'react-router-dom';
import { IconArrowRight } from '@douyinfe/semi-icons';
import ctaImage from '../../assets/images/cta_image.png';

const CTA = () => (
  <section id="about" className="cta-section">
    <div className="container cta-container">
      <div className="cta-content">
        <span className="cta-tagline">Embrace Your Digital Journey</span>
        <h2 className="cta-title">Step into a World of Innovation and Elegance</h2>
        <p className="cta-desc">
          Discover a seamless blend of tradition and modernity as you navigate through our digital courtyard. Explore our offerings and elevate your experience with us.
        </p>
        
        <div className="cta-actions">
          <button className="btn-primary">
            Start Your Journey Now
          </button>
          
          <div className="login-prompt">
            <span className="welcome-text">Welcome Back, Valued Member</span>
            <Link to="/login" className="signin-link">
              Sign In to Access <IconArrowRight />
            </Link>
          </div>
        </div>
      </div>
      <div className="cta-image-wrapper">
        <img src={ctaImage} alt="CTA Visual" className="cta-visual" />
      </div>
    </div>
  </section>
);

export default CTA;
