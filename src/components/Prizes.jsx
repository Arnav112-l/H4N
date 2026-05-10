import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Award } from 'lucide-react';
import './Prizes.css';

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 50 } }
};

const Prizes = () => {
  return (
    <section className="prizes-section container" id="prizes">
      <motion.div 
        className="section-label"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        REWARDS & GLORY
      </motion.div>

      <motion.div 
        className="prizes-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div variants={itemVariants} className="prize-card panel-tech">
          <Medal size={50} className="text-secondary" style={{ marginBottom: '20px' }} />
          <div className="prize-rank bebas">RUNNER UP</div>
          <div className="prize-amount bebas">$4.5K</div>
          <div className="prize-desc">Mentorship & Open Source Cred</div>
        </motion.div>

        <motion.div variants={itemVariants} className="prize-card first-place panel-tech">
          <Trophy size={80} className="text-red-accent" style={{ marginBottom: '30px' }} />
          <div className="prize-rank bebas">GRAND CHAMPION</div>
          <div className="prize-amount bebas">$10K</div>
          <div className="prize-desc">Interview with Meta & Hugging Face</div>
        </motion.div>

        <motion.div variants={itemVariants} className="prize-card panel-tech">
          <Award size={50} className="text-secondary" style={{ marginBottom: '20px' }} />
          <div className="prize-rank bebas">3RD - 8TH PLACE</div>
          <div className="prize-amount bebas">$2K</div>
          <div className="prize-desc">Exclusive Swag & Global Recognition</div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Prizes;
