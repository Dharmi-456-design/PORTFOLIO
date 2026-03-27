// Shared Framer Motion animation variants for consistent premium feel
// Usage: import { fadeUp, fadeIn, staggerContainer, staggerItem } from '../animations';

export const fadeUp = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export const fadeLeft = {
  hidden:  { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0,  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export const fadeRight = {
  hidden:  { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0,  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export const scaleIn = {
  hidden:  { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1,    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export const lineReveal = {
  hidden:  { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

// Container that staggers its children
export const staggerContainer = (stagger = 0.08, delayStart = 0.1) => ({
  hidden:  {},
  visible: { transition: { staggerChildren: stagger, delayChildren: delayStart } },
});

// Card/item child — slides up and fades in
export const staggerItem = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

// Shared viewport config — run once for premium feel
export const viewport = { once: true, margin: '-60px' };
