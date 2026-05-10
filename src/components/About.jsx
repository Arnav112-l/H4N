import React from 'react';
import { Target, Code, Users, Rocket, Globe, Zap, Unlock, Lightbulb, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import './About.css';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: "easeOut" } }
};

const slideRightVariants = {
  hidden: { opacity: 0, x: 100, rotateY: -15, filter: 'blur(15px)' },
  show: { opacity: 1, x: 0, rotateY: 0, filter: 'blur(0px)', transition: { duration: 1, ease: "easeOut" } }
};

const About = () => {
  return (
    <section className="about-section container" id="about">
      <motion.div 
        className="about-left"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div variants={itemVariants} className="section-label">
          WHO WE ARE
        </motion.div>
        
        <motion.h2 variants={itemVariants} className="section-title bebas">
          BUILDING THE FUTURE,<br/>
          <span className="text-red-accent">TOGETHER.</span>
        </motion.h2>
        
        <motion.p variants={itemVariants} className="about-desc">
          We are a community of thinkers, builders, and innovators coming together to solve real-world challenges through code and creativity.
        </motion.p>
        
        <motion.div variants={containerVariants} className="about-features-grid">
          <motion.div variants={itemVariants} className="feature-card" whileHover={{ scale: 1.05, y: -5 }}>
            <Target size={28} className="text-red-accent" />
            <span>REAL PROBLEMS</span>
          </motion.div>
          <motion.div variants={itemVariants} className="feature-card" whileHover={{ scale: 1.05, y: -5 }}>
            <Code size={28} className="text-red-accent" />
            <span>BOLD IDEAS</span>
          </motion.div>
          <motion.div variants={itemVariants} className="feature-card" whileHover={{ scale: 1.05, y: -5 }}>
            <Users size={28} className="text-red-accent" />
            <span>STRONG COMMUNITY</span>
          </motion.div>
          <motion.div variants={itemVariants} className="feature-card" whileHover={{ scale: 1.05, y: -5 }}>
            <Rocket size={28} className="text-red-accent" />
            <span>LASTING IMPACT</span>
          </motion.div>
        </motion.div>
      </motion.div>

      <div className="about-right" style={{ perspective: '1000px' }}>
        <motion.div 
          className="mission-card panel-tech"
          variants={slideRightVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="mission-content">
            <h3 className="bebas text-red-accent">OUR MISSION</h3>
            <p>To empower the next generation to innovate fearlessly, collaborate openly, and create solutions that make a meaningful impact.</p>
          </div>
          <motion.div 
            className="mission-visual"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <Globe size={80} className="globe-icon" />
          </motion.div>
        </motion.div>

        <motion.div 
          className="why-card panel-tech"
          variants={slideRightVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          style={{ originX: 0 }}
        >
          <h3 className="bebas text-red-accent">WHY H4N?</h3>
          <ul className="why-list">
            {[
              { icon: <Zap size={20} />, title: "Learn. Build. Connect.", desc: "All in one high-energy experience." },
              { icon: <Unlock size={20} />, title: "Open to All", desc: "No boundaries. Just passion and purpose." },
              { icon: <Lightbulb size={20} />, title: "Mentorship & Guidance", desc: "From industry experts and innovators." },
              { icon: <Trophy size={20} />, title: "Prizes & Opportunities", desc: "Win rewards, recognition, and much more." }
            ].map((item, idx) => (
              <motion.li 
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + (idx * 0.1) }}
                viewport={{ once: true }}
              >
                <div className="why-icon">{item.icon}</div>
                <div className="why-text">
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
