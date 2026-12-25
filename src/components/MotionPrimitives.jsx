import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Langage d'animation global de NNN PAY.
 * Standards communs : courbes douces, compositor-only (transform / opacity),
 * respect strict de prefers-reduced-motion.
 */

export const MOTION_EASE = [0.22, 1, 0.36, 1];
export const MOTION_VIEWPORT = { once: true, amount: 0.18 };

export function Reveal({
  children,
  delay = 0,
  y = 18,
  duration = 0.5,
  className,
  style,
}) {
  const reduced = useReducedMotion();
  if (reduced) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={MOTION_VIEWPORT}
      transition={{ duration, delay, ease: MOTION_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({ children, className, style, stagger = 0.065 }) {
  const reduced = useReducedMotion();
  if (reduced) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }
  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={MOTION_VIEWPORT}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className, style }) {
  const reduced = useReducedMotion();
  if (reduced) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }
  return (
    <motion.div
      className={className}
      style={style}
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: MOTION_EASE },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function MotionIcon({ children, className, style }) {
  const reduced = useReducedMotion();
  if (reduced) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }
  return (
    <motion.div
      className={className}
      style={style}
      whileHover={{ scale: 1.08, rotate: -3 }}
      transition={{ type: 'spring', stiffness: 360, damping: 20 }}
    >
      {children}
    </motion.div>
  );
}
