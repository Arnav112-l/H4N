import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState("default");

  useEffect(() => {
    const mouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    const mouseOver = (e) => {
      const target = e.target;
      const isClickable = 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') ||
        target.classList.contains('panel-tech') ||
        target.classList.contains('faq-item');
      
      if (isClickable) {
        setCursorVariant("hover");
      } else {
        setCursorVariant("default");
      }
    };

    window.addEventListener("mousemove", mouseMove);
    window.addEventListener("mouseover", mouseOver);

    return () => {
      window.removeEventListener("mousemove", mouseMove);
      window.removeEventListener("mouseover", mouseOver);
    };
  }, []);

  const variants = {
    default: {
      x: mousePosition.x - 16,
      y: mousePosition.y - 16,
      height: 32,
      width: 32,
      border: "1px solid rgba(255, 30, 30, 0.5)",
      backgroundColor: "rgba(255, 30, 30, 0)",
      rotate: 0
    },
    hover: {
      x: mousePosition.x - 24,
      y: mousePosition.y - 24,
      height: 48,
      width: 48,
      border: "2px solid #fff",
      backgroundColor: "rgba(255, 30, 30, 0.1)",
      rotate: 45
    }
  };

  return (
    <>
      <style>{`
        body { cursor: none !important; }
        a, button { cursor: none !important; }
      `}</style>
      
      {/* Inner Pointer Dot */}
      <div 
        style={{
          position: 'fixed',
          top: 0, left: 0,
          width: '6px',
          height: '6px',
          backgroundColor: '#FF1E1E',
          borderRadius: '50%',
          transform: `translate(${mousePosition.x - 3}px, ${mousePosition.y - 3}px)`,
          pointerEvents: 'none',
          zIndex: 999999
        }}
      />

      {/* Outer Reticle */}
      <motion.div
        className="cursor-outer"
        variants={variants}
        animate={cursorVariant}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          borderRadius: '4px', // Boxier tech look
          pointerEvents: 'none',
          zIndex: 999998,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >
        {/* Small Crosshair Reticles inside the box */}
        <div style={{position: 'absolute', width: '100%', height: '1px', backgroundColor: 'rgba(255,30,30,0.2)'}}></div>
        <div style={{position: 'absolute', width: '1px', height: '100%', backgroundColor: 'rgba(255,30,30,0.2)'}}></div>
      </motion.div>
    </>
  );
};

export default CustomCursor;
