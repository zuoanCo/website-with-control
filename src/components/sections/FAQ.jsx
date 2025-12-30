import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IconChevronDown, IconChevronUp } from '@douyinfe/semi-icons';

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      q: "What is Serenity Innovations?",
      a: "We are a platform dedicated to blending tradition with modern technology to elevate your digital experience, offering tools for seamless workflow management."
    },
    {
      q: "How do I get started?",
      a: "Simply click on the 'Start Your Journey Now' button to create an account. Our onboarding process is quick and intuitive."
    },
    {
      q: "Can I customize the dashboard?",
      a: "Yes! Our Professional and Enterprise plans offer extensive customization options to tailor the dashboard to your specific needs."
    },
    {
      q: "Is my data secure?",
      a: "Absolutely. We use enterprise-grade encryption and security protocols to ensure your data is safe and protected at all times."
    }
  ];

  const toggleIndex = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="container">
        <h2 className="section-title text-center">Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map((item, i) => (
            <div key={i} className="faq-item">
              <div className="faq-question" onClick={() => toggleIndex(i)}>
                {item.q}
                {activeIndex === i ? <IconChevronUp /> : <IconChevronDown />}
              </div>
              <AnimatePresence>
                {activeIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="faq-answer">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
