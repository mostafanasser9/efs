import { Variants } from "framer-motion";

/**
 * Reusable Framer Motion animation patterns
 * Available for use in future feature enhancements
 */

// Standard spring transition applied across the app
export const springTransition = {
  type: "spring" as const,
  stiffness: 300,
  damping: 30,
};

// Page transition for tab/route changes
export const pageVariants: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: springTransition },
  exit: { opacity: 0, x: -20, transition: { duration: 0.2 } }
};

// Tooltip entrance/exit
export const tooltipVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: -8 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.2 } },
  exit: { opacity: 0, scale: 0.95, y: -8, transition: { duration: 0.15 } }
};

// Subtle pulse for loading states
export const pulseVariants: Variants = {
  animate: {
    opacity: [1, 0.5, 1],
    transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
  }
};
