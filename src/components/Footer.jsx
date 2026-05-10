import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import terrainImg from '../assets/footer-terrain.png';
import './Footer.css';

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const Footer = () => {
  return (
    <footer className="footer-section" id="contact">
      <div className="footer-container-custom container">
        <div className="footer-top" style={{justifyContent: 'center'}}>
          <motion.div 
            className="footer-cta panel-tech"
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            whileHover={{ boxShadow: "0 0 30px rgba(255, 30, 30, 0.2)" }}
          >
            <div className="cta-content">
              <h3 className="bebas">READY TO BUILD THE FUTURE?</h3>
              <p>Don't just dream it. Code it. Build it. Live it.</p>
              <motion.button 
                className="btn btn-primary" 
                style={{ marginTop: '20px' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                REGISTER NOW <ArrowUpRight size={16} />
              </motion.button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          className="footer-bottom"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="copyright">© 2026 ANTIIGRAVITY. All rights reserved.</div>
          <div className="footer-motto text-red-accent bebas">
            BREAK <span className="text-secondary">&gt;</span> LIMITS <span className="text-secondary">&gt;</span> CREATE
          </div>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <span className="sep">|</span>
            <a href="#">Terms</a>
          </div>
        </motion.div>
      </div>

      {/* Terrain Environment Graphic */}
      <div className="footer-terrain-wrapper">
        <img src={terrainImg} alt="Cyberpunk Terrain" className="footer-terrain-img" />
        <div className="terrain-blend-top"></div>
      </div>
    </footer>
  );
};

export default Footer;
