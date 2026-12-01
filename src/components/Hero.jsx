import { useRef } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const containerRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) / 25);
    y.set((e.clientY - centerY) / 25);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section 
      className="hero container" 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      role="banner"
      aria-label="ANTIIGRAVITY Hackathon hero section"
    >
      <div className="hero-content">
        <motion.div 
          className="tagline"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="dot" aria-hidden="true"></span>
          <span className="text-red-accent">SYSTEM ONLINE</span> 
        </motion.div>

        <motion.div 
          className="hero-title-container"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h1 className="hero-title text-white">BREAK.</h1>
          <h1 className="hero-title text-white">LIMITS.</h1>
          <h1 className="hero-title text-red-accent">CREATE IMPACT.</h1>
        </motion.div>

        <motion.p 
          className="hero-desc"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          Join the next generation of innovators, builders, and creators shaping the future through technology and disruptive ideas.
        </motion.p>

        <motion.div 
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <button className="btn btn-primary" aria-label="Join ANTIIGRAVITY hackathon now">
            Join Now <ArrowRight size={18} aria-hidden="true" />
          </button>
          <button className="btn btn-primary" aria-label="Become a partner">
            Become Partner <Users size={18} aria-hidden="true" />
          </button>
          <button className="btn btn-primary" aria-label="Explore more about the hackathon">
            Explore More <ArrowRight size={18} aria-hidden="true" />
          </button>
        </motion.div>
      </div>

    </section>
  );
};

export default Hero;
