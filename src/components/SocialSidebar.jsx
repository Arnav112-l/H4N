import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Briefcase, MessageCircle, MessageSquare } from 'lucide-react';
import './SocialSidebar.css';

const SocialSidebar = () => {
  return (
    <motion.div 
      className="social-sidebar"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 1 }}
    >
      <div className="social-icons glass-panel">
        <a href="#" className="social-link"><MessageSquare size={20} /></a>
        <a href="#" className="social-link"><Camera size={20} /></a>
        <a href="#" className="social-link"><Briefcase size={20} /></a>
        <a href="#" className="social-link"><MessageCircle size={20} /></a>
      </div>
      
      <div className="scroll-indicator">
        <span className="scroll-text">SCROLL</span>
        <div className="scroll-line"></div>
        <div className="scroll-dot"></div>
      </div>
    </motion.div>
  );
};

export default SocialSidebar;
