import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { IconArrowLeft } from '@douyinfe/semi-icons';
import RainEffect from '../components/RainEffect';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    // Simulate login delay
    setTimeout(() => {
      setLoading(false);
      localStorage.setItem('isLoggedIn', 'true');
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="login-container">
      {/* Background Decor: Abstract Ink Circle */}
      <motion.div
        className="login-bg-circle"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 2 }}
      />

      <motion.div 
        className="login-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="login-title">身份验证</h1>

        <div className="input-group">
          <input 
            type="text" 
            className="zen-input" 
            placeholder="账户 / Account" 
          />
        </div>

        <div className="input-group">
          <input 
            type="password" 
            className="zen-input" 
            placeholder="口令 / Passphrase" 
          />
        </div>

        <motion.button 
          className="seal-btn"
          onClick={handleLogin}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {loading ? '...' : '登入'}
        </motion.button>

        <Link to="/" className="back-link">
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <IconArrowLeft /> 返回首页
          </span>
        </Link>
      </motion.div>
    </div>
  );
};

export default Login;
