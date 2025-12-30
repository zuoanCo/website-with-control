import React from 'react';

const Contact = () => (
  <section id="contact" className="contact-section">
    <div className="container contact-container">
      <div className="contact-text">
        <h2 className="section-title">Get in Touch</h2>
        <p className="section-desc">
          Have questions or need assistance? Our dedicated team is here to help you navigate your digital journey.
        </p>
        <div className="contact-info">
          <div className="contact-item">
            <strong>Email:</strong> support@serenity.com
          </div>
          <div className="contact-item">
            <strong>Phone:</strong> +1 (555) 123-4567
          </div>
          <div className="contact-item">
            <strong>Address:</strong> 123 Innovation Dr, Tech City
          </div>
        </div>
      </div>
      <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input type="text" id="name" className="form-input" placeholder="Your Name" />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" className="form-input" placeholder="Your Email" />
        </div>
        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea id="message" className="form-textarea" placeholder="How can we help?" rows="4"></textarea>
        </div>
        <button type="submit" className="btn-primary" style={{ width: '100%' }}>Send Message</button>
      </form>
    </div>
  </section>
);

export default Contact;
