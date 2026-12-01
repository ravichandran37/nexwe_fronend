import React from 'react';
import { motion } from 'framer-motion';

const LINE_VARIANTS = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 0.3,
    transition: { duration: 1.5, ease: 'easeInOut' },
  },
};

export function ArchitectureLines({ isRevealed = false, className = 'arch-lines', ...props }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1000 600"
      preserveAspectRatio="none"
      aria-hidden="true"
      {...props}
    >
      {isRevealed && (
        <>
          <motion.path
            d="M500,80 L500,150 L200,150 L200,220"
            stroke="var(--primary)"
            strokeWidth="2"
            fill="none"
            variants={LINE_VARIANTS}
            initial="hidden"
            animate="visible"
          />
          <motion.path
            d="M500,80 L500,220"
            stroke="var(--primary)"
            strokeWidth="2"
            fill="none"
            variants={LINE_VARIANTS}
            initial="hidden"
            animate="visible"
          />
          <motion.path
            d="M500,80 L500,150 L800,150 L800,220"
            stroke="var(--primary)"
            strokeWidth="2"
            fill="none"
            variants={LINE_VARIANTS}
            initial="hidden"
            animate="visible"
          />
          <motion.path
            d="M200,320 L200,450 L500,450 L500,480"
            stroke="var(--primary)"
            strokeWidth="2"
            fill="none"
            variants={LINE_VARIANTS}
            initial="hidden"
            animate="visible"
          />
          <motion.path
            d="M500,320 L500,480"
            stroke="var(--primary)"
            strokeWidth="2"
            fill="none"
            variants={LINE_VARIANTS}
            initial="hidden"
            animate="visible"
          />
          <motion.path
            d="M800,320 L800,450 L500,450 L500,480"
            stroke="var(--primary)"
            strokeWidth="2"
            fill="none"
            variants={LINE_VARIANTS}
            initial="hidden"
            animate="visible"
          />
        </>
      )}
    </svg>
  );
}
