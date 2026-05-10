import React from 'react';
import { motion } from 'framer-motion';
import { Users, Code, Trophy, Rocket, Globe } from 'lucide-react';
import './SystemStats.css';

const statsData = [
  { icon: <Users size={24} className="text-red-accent" />, number: "1000+", label: "PARTICIPANTS" },
  { icon: <Code size={24} className="text-red-accent" />, number: "250+", label: "TEAMS" },
  { icon: <Rocket size={24} className="text-red-accent" />, number: "50+", label: "MENTORS" },
  { icon: <Trophy size={24} className="text-red-accent" />, number: "₹10L+", label: "PRIZE POOL" },
  { icon: <Globe size={24} className="text-red-accent" />, number: "10+", label: "COUNTRIES" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, filter: 'blur(5px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { type: "spring" } }
};

const SystemStats = () => {
  return (
    <div className="stats-strip-container container">
      <motion.div 
        className="footer-stats-section"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8 }}
      >
        <div className="section-label" style={{marginBottom: '15px'}}>SYSTEM STATS</div>
        <motion.div 
          className="footer-stats panel-tech"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {statsData.map((stat, index) => (
            <React.Fragment key={index}>
              <motion.div variants={itemVariants} className="stat-item-small" whileHover={{ scale: 1.1 }}>
                {stat.icon}
                <div>
                  <h3 className="bebas">{stat.number}</h3>
                  <p>{stat.label}</p>
                </div>
              </motion.div>
              {index < statsData.length - 1 && <div className="stat-divider-small"></div>}
            </React.Fragment>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SystemStats;
