import React, { useState } from 'react';
import { IconTick } from '@douyinfe/semi-icons';

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: 'Essential',
      price: isYearly ? '$290' : '$29',
      period: isYearly ? '/yr' : '/mo',
      desc: 'For individuals and small teams',
      features: ['Basic Analytics', '5 Team Members', 'Email Support', '10GB Storage']
    },
    {
      name: 'Professional',
      price: isYearly ? '$990' : '$99',
      period: isYearly ? '/yr' : '/mo',
      desc: 'For growing businesses',
      features: ['Advanced Analytics', 'Unlimited Team Members', 'Priority Support', '100GB Storage', 'Custom Reporting'],
      isFeatured: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      desc: 'For large organizations',
      features: ['Dedicated Account Manager', '24/7 Phone Support', 'Unlimited Storage', 'On-premise Deployment', 'SLA Guarantee']
    }
  ];

  return (
    <section id="pricing" className="pricing-section">
      <div className="container">
        <div className="pricing-header-wrapper">
          <h2 className="section-title text-center">Flexible Plans for Every Need</h2>
          <div className="pricing-toggle">
            <button 
              className={`pricing-toggle-btn ${!isYearly ? 'active' : ''}`}
              onClick={() => setIsYearly(false)}
            >
              Monthly
            </button>
            <button 
              className={`pricing-toggle-btn ${isYearly ? 'active' : ''}`}
              onClick={() => setIsYearly(true)}
            >
              Yearly
            </button>
          </div>
        </div>
        
        <div className="pricing-grid">
          {plans.map((plan) => (
            <div key={plan.name} className={`pricing-card ${plan.isFeatured ? 'featured' : ''}`}>
              <div className="plan-header">
                <h3 className="plan-name">{plan.name}</h3>
                <p className="plan-desc">{plan.desc}</p>
              </div>
              <div className="plan-price">
                {plan.price}<span>{plan.period}</span>
              </div>
              <ul className="plan-features">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>
                    <IconTick className="check-icon" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`btn-full ${plan.isFeatured ? 'primary' : 'outline'}`}>
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
