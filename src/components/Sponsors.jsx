import React from 'react';
import { motion } from 'framer-motion';
import './Sponsors.css';

const sponsorsList = [
  "META AI", "PYTORCH", "HUGGING FACE", "SCALER SCHOOL OF TECHNOLOGY", "NVIDIA", "GITHUB", "OPENAI", "DISCORD"
];

const Sponsors = () => {
  return (
    <section className="sponsors-section container" id="sponsors">
      <motion.div 
        className="section-label"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        BACKED BY INDUSTRY LEADERS
      </motion.div>

      <div className="marquee-container">
        <motion.div 
          className="marquee-content"
          animate={{ x: [0, -1000] }}
          transition={{ ease: "linear", duration: 15, repeat: Infinity }}
        >
          {/* Double the list for seamless looping */}
          {[...sponsorsList, ...sponsorsList, ...sponsorsList].map((sponsor, index) => (
            <div key={index} className="sponsor-logo">
              {sponsor}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Sponsors;
