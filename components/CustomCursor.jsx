'use client';
import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import styles from './CustomCursor.module.css';

export const CustomCursor = () => {
  const [isHovering, setIsHovering] = useState(false);
  
  // Using springs for smoother cursor follow
  const cursorX = useSpring(0, { damping: 25, stiffness: 200, mass: 0.5 });
  const cursorY = useSpring(0, { damping: 25, stiffness: 200, mass: 0.5 });

  useEffect(() => {
    const updateMousePosition = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      if (['A', 'BUTTON', 'INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) {
        setIsHovering(true);
      } else {
        const parent = e.target.closest('a, button');
        if (parent) {
          setIsHovering(true);
        } else {
          setIsHovering(false);
        }
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY]);

  const variants = {
    default: {
      height: 32,
      width: 32,
      x: "-50%",
      y: "-50%",
      backgroundColor: 'transparent',
      border: '2px solid rgba(59, 130, 246, 0.8)',
    },
    hover: {
      height: 64,
      width: 64,
      x: "-50%",
      y: "-50%",
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      border: '2px solid rgba(59, 130, 246, 0.3)',
      backdropFilter: 'blur(4px)',
    }
  };

  return (
    <motion.div
      className={styles.cursor}
      variants={variants}
      animate={isHovering ? 'hover' : 'default'}
      style={{
        left: cursorX,
        top: cursorY
      }}
      transition={{ type: 'tween', ease: 'backOut', duration: 0.2 }}
    />
  );
};
