import type { Variants, Transition } from 'framer-motion';

export const spring: Transition = { type: 'spring', stiffness: 300, damping: 30 };
export const springSoft: Transition = { type: 'spring', stiffness: 200, damping: 25 };
export const springGentle: Transition = { type: 'spring', stiffness: 120, damping: 18 };
export const easeOut: Transition = { duration: 0.4, ease: [0.16, 1, 0.3, 1] as any };
export const easeInOut: Transition = { duration: 0.5, ease: [0.4, 0, 0.2, 1] as any };

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5 } },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as any } },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: spring },
};

export const scaleUp: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: { opacity: 1, scale: 1, transition: springSoft },
};

export const zoomIn: Variants = {
  hidden: { opacity: 0, scale: 1.15 },
  visible: { opacity: 1, scale: 1, transition: easeOut },
};

export const slideUp: Variants = {
  hidden: { opacity: 0, y: '100%' },
  visible: { opacity: 1, y: 0, transition: springSoft },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

export const staggerFast: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

export const staggerSlow: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export const listItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export const cardHover = {
  whileHover: { y: -8, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] as any } },
  whileTap: { scale: 0.98 },
};

export const buttonHover = {
  whileHover: { scale: 1.04, y: -2 },
  whileTap: { scale: 0.95 },
};

export const iconHover = {
  whileHover: { scale: 1.2, rotate: 6 },
  whileTap: { scale: 0.9 },
};

export const rotateIn: Variants = {
  hidden: { opacity: 0, rotate: -180, scale: 0 },
  visible: { opacity: 1, rotate: 0, scale: 1, transition: spring },
};

export const flipIn: Variants = {
  hidden: { opacity: 0, rotateX: 90 },
  visible: { opacity: 1, rotateX: 0, transition: easeOut },
};

export const pageTransitions: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as any } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
};

export const lineGrow: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any } },
};

export const popIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: spring },
};

export const bounceIn: Variants = {
  hidden: { opacity: 0, y: -40, scale: 0.8 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 260, damping: 12 },
  },
};

export const glowPulse: Variants = {
  hidden: { opacity: 0.6 },
  visible: {
    opacity: [0.6, 1, 0.6],
    scale: [1, 1.03, 1],
    transition: { duration: 2.5, repeat: Infinity },
  },
};

export const viewportOnce = { once: true, amount: 0.15 as const };
export const viewportSome = { once: false, amount: 0.2 as const };

