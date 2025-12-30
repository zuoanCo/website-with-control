import React from 'react';

const Partners = () => {
  const partners = [
    "TechGlobal", "InnovateX", "FutureScale", "Nexus Systems", "AlphaWave"
  ];

  return (
    <section className="partners-section">
      <div className="container">
        <h3 className="section-label">Our Esteemed Partners and Collaborators</h3>
        <div className="partners-grid">
          {partners.map((partner, i) => (
            <div key={i} className="partner-logo-placeholder">
              <span className="partner-name">{partner}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
