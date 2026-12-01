import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  return (
    <motion.nav 
      className="navbar container"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="nav-logo bebas" style={{ fontSize: '2rem', letterSpacing: '2px' }}>
        <span className="text-white">ANTI</span><span className="text-red-accent">IGRAVITY</span>
      </div>

      <ul className="nav-links" role="list">
        {['HOME', 'ABOUT', 'TRACKS', 'TIMELINE', 'SPONSORS', 'FAQ', 'CONTACT'].map((item, index) => (
          <li key={index} className={item === 'HOME' ? 'active' : ''}>
            <a href={`#${item.toLowerCase()}`} aria-label={`Navigate to ${item.toLowerCase()} section`}>{item}</a>
          </li>
        ))}
      </ul>

      <button className="btn btn-outline nav-btn" aria-label="Join the hackathon now">
        JOIN NOW <ArrowUpRight size={16} aria-hidden="true" />
      </button>
    </motion.nav>
  );
};

export default Navbar;
