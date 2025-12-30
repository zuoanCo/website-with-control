import React from 'react';

const Stats = () => {
  const stats = [
    { label: "Active Users", value: "10K+" },
    { label: "Global Partners", value: "50+" },
    { label: "Awards Won", value: "12" },
    { label: "Uptime", value: "99.9%" },
  ];

  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <div key={i} className="stat-card">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
