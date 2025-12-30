import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const InkMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: '归', path: '/' },
    { label: '隐', path: '/about' },
    { label: '入', path: '/login' },
  ];

  return (
    <>
      {/* Trigger: Abstract Ink Blot */}
      <motion.div 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          top: '30px',
          right: '30px',
          width: '60px',
          height: '60px',
          zIndex: 100,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {/* Ink Blot Graphic (CSS Radial Gradient simulation) */}
        <div style={{
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle, #D1D5DB 0%, transparent 70%)',
          filter: 'blur(5px)',
          opacity: 0.8,
          borderRadius: '50%'
        }} />
        <div style={{
          position: 'absolute',
          color: '#0F1014',
          fontFamily: 'var(--font-serif)',
          fontWeight: 900,
          fontSize: '1.2rem'
        }}>
          {isOpen ? '闭' : '墨'}
        </div>
      </motion.div>

      {/* Fullscreen Overlay Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(15, 16, 20, 0.95)',
              backdropFilter: 'blur(10px)',
              zIndex: 99,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {menuItems.map((item, index) => (
              <motion.div
                key={item.path}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ delay: index * 0.1 + 0.2 }}
              >
                <Link 
                  to={item.path} 
                  onClick={() => setIsOpen(false)}
                  style={{
                    display: 'block',
                    fontSize: '3rem',
                    color: '#D1D5DB',
                    textDecoration: 'none',
                    fontFamily: 'var(--font-serif)',
                    marginBottom: '40px',
                    letterSpacing: '0.2em',
                    position: 'relative'
                  }}
                  className="ink-menu-item"
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default InkMenu;
