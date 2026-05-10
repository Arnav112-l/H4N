import React from 'react';
import { motion } from 'framer-motion';
import { Hexagon } from 'lucide-react';
import { timelineEvents, HACKATHON_START } from '../data/timeline';
import { useCountdown } from '../hooks/useCountdown';
import './Timeline.css';

const typeColor = {
  milestone: '#FF1E1E',
  start:     '#FF1E1E',
  session:   'rgba(255,255,255,0.6)',
  deadline:  '#FF6B00',
};

const Timeline = () => {
  const { days, hours, minutes, seconds } = useCountdown(HACKATHON_START);

  return (
    <section className="timeline-section container" id="timeline">
      {/* ── Left: event list ── */}
      <div className="timeline-left">
        <motion.div
          className="section-label"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          EVENT TIMELINE
        </motion.div>

        <motion.h2
          className="section-heading bebas"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          JUNE <span className="text-red-accent">12 – 14</span>
        </motion.h2>

        <div className="timeline-container">
          {/* Animated vertical line */}
          <motion.div
            className="timeline-line"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            style={{ originY: 0 }}
          />

          {timelineEvents.map((item, index) => (
            <motion.div
              className={`timeline-item ${item.active ? 'active' : ''}`}
              key={item.id}
              initial={{ opacity: 0, x: -50, filter: 'blur(10px)' }}
              whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: 0.2 + index * 0.15, type: 'spring', stiffness: 60 }}
            >
              <div className="timeline-marker">
                <Hexagon
                  size={22}
                  style={{ color: typeColor[item.type] || '#fff' }}
                />
                {item.active && (
                  <motion.div
                    className="marker-glow"
                    animate={{ scale: [1, 1.6, 1], opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </div>
              <div className="timeline-content">
                <div className="timeline-meta">
                  <span className="timeline-date" style={{ color: typeColor[item.type] }}>
                    {item.date}
                  </span>
                  <span className="timeline-time">{item.time}</span>
                </div>
                <h4 className="bebas">{item.title}</h4>
                <p>{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Right: live countdown ── */}
      <div className="timeline-right">
        <motion.div
          className="countdown-card panel-tech"
          initial={{ opacity: 0, x: 60, scale: 0.9 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: 'easeOut' }}
          whileHover={{ scale: 1.02, boxShadow: '0 0 40px rgba(255,30,30,0.2)' }}
        >
          <div className="countdown-overlay" />
          <div className="countdown-content">
            <div className="section-label" style={{ marginBottom: '8px' }}>HACKATHON STARTS IN</div>
            <div className="timer-display bebas">
              {[
                { val: days,    label: 'DAYS' },
                { val: hours,   label: 'HRS' },
                { val: minutes, label: 'MINS' },
                { val: seconds, label: 'SECS' },
              ].map(({ val, label }, i) => (
                <React.Fragment key={label}>
                  {i > 0 && <div className="time-sep">:</div>}
                  <div className="time-block">
                    <motion.span
                      key={val}
                      initial={{ y: -10, opacity: 0 }}
                      animate={{ y: 0,   opacity: 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      {String(val ?? 0).padStart(2, '0')}
                    </motion.span>
                    <p>{label}</p>
                  </div>
                </React.Fragment>
              ))}
            </div>

            <div className="countdown-date bebas">
              JUNE 12–14, 2026
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Timeline;
