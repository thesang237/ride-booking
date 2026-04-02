import type { Variants } from 'framer-motion';

export const bottomSheetVariants: Variants = {
  hidden: { y: '100%', opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', damping: 30, stiffness: 300, mass: 0.8 },
  },
  exit: {
    y: '100%',
    opacity: 0,
    transition: { duration: 0.25, ease: 'easeIn' },
  },
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
};

export const scaleIn: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { type: 'spring', damping: 15, stiffness: 400 },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

export const slideInLeft: Variants = {
  hidden: { x: -24, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
  },
};

export const pulseRing = {
  initial: { scale: 1, opacity: 0.8 },
  animate: {
    scale: [1, 1.5, 1.8],
    opacity: [0.8, 0.4, 0],
    transition: { duration: 2, repeat: Infinity, ease: 'easeOut' },
  },
};

export const ipPulse = {
  initial: { scale: 1, opacity: 1 },
  animate: {
    scale: [1, 1.15, 1],
    transition: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
  },
};

export const driverBounce = {
  initial: { y: 0 },
  animate: {
    y: [0, -4, 0],
    transition: { duration: 1.2, repeat: Infinity, ease: 'easeInOut' },
  },
};

export const flashGlow = {
  initial: { boxShadow: '0 0 0 0 rgba(242, 42, 112, 0)' },
  animate: {
    boxShadow: [
      '0 0 0 0 rgba(242, 42, 112, 0)',
      '0 0 20px 8px rgba(242, 42, 112, 0.35)',
      '0 0 0 0 rgba(242, 42, 112, 0)',
    ],
    transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
  },
};

export const checkmarkDraw: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut', delay: 0.3 },
  },
};

export const confettiPiece = (i: number): Variants => ({
  hidden: { y: 0, x: 0, opacity: 1, rotate: 0, scale: 1 },
  visible: {
    y: [0, -80 - Math.random() * 60, 120],
    x: [(i - 5) * 20, (i - 5) * 40 + (Math.random() - 0.5) * 60],
    opacity: [1, 1, 0],
    rotate: [0, Math.random() * 360],
    scale: [1, 1, 0.5],
    transition: {
      duration: 1.5 + Math.random() * 0.5,
      ease: 'easeOut',
      delay: Math.random() * 0.3,
    },
  },
});
