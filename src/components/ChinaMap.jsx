import React from 'react';
import { motion } from 'framer-motion';

// Mock data for user distribution
const mapPoints = [
  { x: 70, y: 30, city: 'Beijing', val: 80 },
  { x: 75, y: 45, city: 'Shanghai', val: 95 },
  { x: 65, y: 55, city: 'Shenzhen', val: 90 },
  { x: 60, y: 50, city: 'Chengdu', val: 70 },
  { x: 50, y: 40, city: 'Xi\'an', val: 60 },
  { x: 72, y: 52, city: 'Hangzhou', val: 85 },
];

export const ChinaMap = () => {
  return (
    <div style={{ position: 'relative', width: '100%', height: '400px', background: 'transparent' }}>
      {/* Background Grid */}
      <div style={{ 
        position: 'absolute', inset: 0, 
        backgroundImage: 'radial-gradient(circle, #ccc 1px, transparent 1px)',
        backgroundSize: '24px 24px',
        opacity: 0.2
      }}></div>

      {/* Abstract Map Outline (SVG) */}
      <svg viewBox="0 0 100 80" style={{ width: '100%', height: '100%', opacity: 0.15 }}>
         <path d="M20,30 Q30,10 50,15 T80,30 T90,60 T60,70 T40,60 T20,50 Z" fill="none" stroke="var(--color-ink-900)" strokeWidth="0.5" />
      </svg>

      {/* Interactive Points */}
      {mapPoints.map((point, index) => (
        <motion.div
          key={index}
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          style={{
            position: 'absolute',
            left: `${point.x}%`,
            top: `${point.y}%`,
            width: '12px',
            height: '12px',
          }}
        >
          {/* Ripple Effect */}
          <motion.div
            animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeOut" }}
            style={{
              position: 'absolute',
              top: 0, left: 0,
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              backgroundColor: 'var(--color-accent-red)',
            }}
          />
          {/* Core Dot */}
          <div style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            backgroundColor: 'var(--color-accent-red)',
            boxShadow: '0 2px 8px rgba(155, 44, 44, 0.3)'
          }}></div>
          
          {/* Label */}
          <div style={{
            position: 'absolute',
            top: '-24px',
            left: '50%',
            transform: 'translateX(-50%)',
            fontSize: '11px',
            color: 'var(--color-ink-700)',
            whiteSpace: 'nowrap',
            fontFamily: 'var(--font-sans)',
            letterSpacing: '0.05em'
          }}>
            {point.city}
          </div>
        </motion.div>
      ))}
      
      <div style={{ 
        position: 'absolute', 
        bottom: '20px', 
        right: '20px', 
        fontSize: '12px', 
        color: 'var(--color-ink-300)',
        fontFamily: 'var(--font-serif)',
        fontStyle: 'italic'
      }}>
        * Real-time Distribution
      </div>
    </div>
  );
};
