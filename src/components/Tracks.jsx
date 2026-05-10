import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { tracks } from '../data/tracks';
import './Tracks.css';

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.92, filter: 'blur(8px)' },
  show:   { opacity: 1, y: 0,  scale: 1,    filter: 'blur(0px)', transition: { type: 'spring', stiffness: 60, damping: 15 } },
  exit:   { opacity: 0, y: -20, scale: 0.95, filter: 'blur(6px)', transition: { duration: 0.25 } },
};

const containerVariants = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const TrackCard = ({ track }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="track-card"
      variants={cardVariants}
      style={{
        '--accent':   track.color,
        background:   track.gradient,
        borderColor:  hovered ? track.color : 'rgba(255,255,255,0.06)',
      }}
      whileHover={{ y: -12, scale: 1.03, boxShadow: `0 24px 50px ${track.color}30` }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      {/* Top badge */}
      <div className="track-num" style={{ color: track.color }}>
        // TRACK {track.num}
      </div>

      {/* Emoji icon with glow */}
      <motion.div
        className="track-emoji"
        animate={hovered ? { scale: 1.2, rotate: [0, -8, 8, 0] } : { scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        {track.emoji}
        {hovered && (
          <motion.div
            className="emoji-glow"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1.8 }}
            exit={{ opacity: 0 }}
            style={{ background: `radial-gradient(circle, ${track.color}40 0%, transparent 70%)` }}
          />
        )}
      </motion.div>

      {/* Title */}
      <h3 className="track-title bebas" style={{ color: hovered ? track.color : '#fff' }}>
        {track.title}
      </h3>

      {/* Description */}
      <p className="track-desc">{track.description}</p>

      {/* Challenges list */}
      <AnimatePresence>
        {hovered && (
          <motion.ul
            className="track-challenges"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            {track.challenges.map((c, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                style={{ color: track.color }}
              >
                <span style={{ color: track.color }}>→</span> {c}
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      {/* Corner accent */}
      <div className="track-corner-tl" style={{ borderColor: track.color }} />
      <div className="track-corner-br" style={{ borderColor: track.color }} />
    </motion.div>
  );
};

const Tracks = () => (
  <section className="tracks-section container" id="tracks">
    <motion.div
      className="section-label"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7 }}
    >
      HACKATHON TRACKS
    </motion.div>

    <motion.h2
      className="section-heading bebas"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: 0.1 }}
    >
      CHOOSE YOUR <span className="text-red-accent">BATTLEFIELD</span>
    </motion.h2>

    <motion.div
      className="tracks-grid"
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
    >
      {tracks.map((track) => (
        <TrackCard key={track.id} track={track} />
      ))}
    </motion.div>
  </section>
);

export default Tracks;
