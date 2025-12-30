import React from 'react';
import featureImage from '../../assets/images/feature_image.png';

const Features = () => {
  const features = [
    {
      title: "Seamless Integration",
      desc: "Connect your existing tools with our platform effortlessly. Our smart integration layer ensures your workflow remains uninterrupted and efficient."
    },
    {
      title: "Data Visualization",
      desc: "Transform complex data into clear, actionable insights. Our elegant charts and graphs help you make informed decisions with confidence."
    },
    {
      title: "Secure Architecture",
      desc: "Built on a foundation of trust. We employ state-of-the-art security measures to protect your data, giving you peace of mind."
    },
    {
      title: "Real-time Collaboration",
      desc: "Work together with your team in real-time, no matter where you are. Share ideas and feedback instantly."
    },
    {
      title: "AI-Powered Insights",
      desc: "Leverage the power of artificial intelligence to uncover hidden trends and opportunities in your data."
    },
    {
      title: "Customizable Workflows",
      desc: "Tailor the platform to fit your unique business processes. Create custom workflows that match how your team works."
    }
  ];

  return (
    <section id="services" className="features-section">
      <div className="container">
        <div className="features-header">
          <div className="features-text">
            <h2 className="section-title">Innovative Features at a Glance</h2>
            <p className="section-desc">
              Experience the fusion of modern technology and traditional elegance, where every pixel tells a story of sophistication and serenity. Our platform is designed to offer a seamless user experience.
            </p>
          </div>
          <div className="features-image-wrapper">
            <img src={featureImage} alt="Features Visual" className="features-visual" />
          </div>
        </div>
        
        <div className="features-grid">
          {features.map((feature, i) => (
            <div key={i} className="feature-card">
              <div className="feature-icon-box" />
              <h4 className="feature-title">{feature.title}</h4>
              <p className="feature-text">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
