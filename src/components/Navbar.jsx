import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import logoImg from '../assets/ChatGPT Image May 10, 2026, 05_39_52 PM.png';
import './Navbar.css';

const Navbar = () => {
  return (
    <motion.nav 
      className="navbar container"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="nav-logo bebas" style={{ fontSize: '2rem', letterSpacing: '2px' }}>
        <span className="text-white">ANTI</span><span className="text-red-accent">IGRAVITY</span>
      </div>

      <ul className="nav-links">
        {['HOME', 'ABOUT', 'TRACKS', 'TIMELINE', 'SPONSORS', 'FAQ', 'CONTACT'].map((item, index) => (
          <li key={index} className={item === 'HOME' ? 'active' : ''}>
            <a href={`#${item.toLowerCase()}`}>{item}</a>
          </li>
        ))}
      </ul>

      <button className="btn btn-outline nav-btn">
        JOIN NOW <ArrowUpRight size={16} />
      </button>
    </motion.nav>
  );
};

export default Navbar;
