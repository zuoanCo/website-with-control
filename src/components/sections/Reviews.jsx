import React from 'react';
import { IconQuote } from '@douyinfe/semi-icons';
import avatar1 from '../../assets/images/user_avatar_1.png';
import avatar2 from '../../assets/images/user_avatar_2.png';

const Reviews = () => (
  <section className="reviews-section">
    <div className="container">
      <h2 className="section-title text-center">Hear from Our Happy Clients</h2>
      <div className="reviews-grid">
        <div className="review-card">
          <IconQuote className="quote-icon" />
          <p className="review-text">"Working with Serenity Innovations has transformed our business operations. Their attention to detail and innovative solutions are unmatched."</p>
          <div className="reviewer-info">
            <img src={avatar1} alt="William Chen" className="reviewer-avatar" />
            <div>
              <div className="reviewer-name">William Chen</div>
              <div className="reviewer-role">CEO of Tech Innovations</div>
            </div>
          </div>
        </div>
        
        <div className="review-card">
          <IconQuote className="quote-icon" />
          <p className="review-text">"The team's expertise and dedication are evident in every project. They've helped us elevate our brand and achieve our goals seamlessly."</p>
          <div className="reviewer-info">
            <img src={avatar2} alt="Aisha Patel" className="reviewer-avatar" />
            <div>
              <div className="reviewer-name">Aisha Patel</div>
              <div className="reviewer-role">Founder of Creative Solutions</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Reviews;
