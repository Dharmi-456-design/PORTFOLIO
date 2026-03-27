import React, { useState, useEffect } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CustomCursor = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [hoverText, setHoverText] = useState('');

  // Raw mouse coordinates
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Outer ring spring: Smooth lag
  const ringX = useSpring(mouseX, { stiffness: 100, damping: 20 });
  const ringY = useSpring(mouseY, { stiffness: 100, damping: 20 });
  
  // Inner dot spring: More responsive but still smooth
  const dotX = useSpring(mouseX, { stiffness: 400, damping: 30 });
  const dotY = useSpring(mouseY, { stiffness: 400, damping: 30 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const clickable = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') ||
        target.classList.contains('magnetic-hover');
      
      const text = target.getAttribute('data-cursor-text') || (clickable ? 'Click' : '');
      
      setIsHovering(!!clickable);
      setHoverText(text);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[10000]">
      {/* Simple Outer Ring */}
      <motion.div
        className="absolute top-0 left-0 w-10 h-10 border border-secondary rounded-full"
        style={{ 
          x: ringX, 
          y: ringY, 
          translateX: '-50%', 
          translateY: '-50%',
          willChange: 'transform'
        }}
        animate={{ 
          scale: isHovering ? 1.5 : 1,
          opacity: 0.8
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
      />

      {/* Simple Inner Dot */}
      <motion.div
        className="absolute top-0 left-0 w-2 h-2 bg-secondary rounded-full"
        style={{ 
          x: dotX, 
          y: dotY, 
          translateX: '-50%', 
          translateY: '-50%',
          willChange: 'transform'
        }}
        animate={{ 
          scale: isHovering ? 0 : 1 
        }}
      />

      {/* Tooltip Indicator */}
      {isHovering && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="absolute bg-secondary text-background px-2 py-0.5 rounded text-[10px] font-bold tracking-wider"
          style={{ 
            x: ringX, 
            y: ringY, 
            translateX: '-50%', 
            translateY: '-180%',
            boxShadow: '0 4px 10px rgba(0, 255, 255, 0.3)'
          }}
        >
          {hoverText}
        </motion.div>
      )}
    </div>
  );
};

export default CustomCursor;
