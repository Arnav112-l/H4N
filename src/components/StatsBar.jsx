import React from 'react';
import { motion } from 'framer-motion';
import { Users, Code, Rocket, Trophy } from 'lucide-react';
import './StatsBar.css';

const statsData = [
  { icon: <Users size={24} className="stat-icon-red" />, value: '1000+', label: 'PARTICIPANTS' },
  { icon: <Code size={24} className="stat-icon-red" />, value: '250+', label: 'TEAMS' },
  { icon: <Rocket size={24} className="stat-icon-red" />, value: '50+', label: 'MENTORS' },
  { icon: <Trophy size={24} className="stat-icon-red" />, value: '₹10L+', label: 'PRIZE POOL' },
];

const StatsBar = () => {
  return (
    <motion.div 
      className="stats-container container"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.2 }}
    >
      {statsData.map((stat, index) => (
        <React.Fragment key={index}>
          <div className="stat-item">
            <div className="stat-icon-wrapper">
              {stat.icon}
            </div>
            <div className="stat-text">
              <h3 className="stat-value bebas text-white">{stat.value}</h3>
              <p className="stat-label">{stat.label}</p>
            </div>
          </div>
          {index < statsData.length - 1 && <div className="stat-divider"></div>}
        </React.Fragment>
      ))}
    </motion.div>
  );
};

export default StatsBar;
