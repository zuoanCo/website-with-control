import React from 'react';

const Process = () => {
  const steps = [
    { title: "Sign Up", desc: "Create your account in seconds." },
    { title: "Connect", desc: "Link your data sources securely." },
    { title: "Analyze", desc: "Get instant insights and reports." },
    { title: "Optimize", desc: "Improve your workflow with AI." }
  ];

  return (
    <section className="process-section">
      <div className="container">
        <h2 className="section-title text-center">How It Works</h2>
        <div className="process-grid">
          {steps.map((step, i) => (
            <div key={i} className="process-card">
              <div className="process-number">0{i + 1}</div>
              <h4 className="process-title">{step.title}</h4>
              <p className="process-text">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
