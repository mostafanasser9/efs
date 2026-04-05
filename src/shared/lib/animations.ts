import { Variants } from "framer-motion";

// Staggered container for bento grid items
export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.02,
      staggerDirection: -1,
    },
  },
};

// Individual item animation
export const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

// Hover scale animation (magnetic effect)
export const magneticHoverVariants: Variants = {
  initial: {
    scale: 1,
    borderColor: "rgba(63, 63, 70, 0.5)", // zinc-800/50
  },
  hover: {
    scale: 1.01,
    borderColor: "rgba(63, 63, 70, 0.7)", // zinc-700/70
    transition: {
      duration: 0.2,
      ease: "easeInOut",
    },
  },
};

// Tab indicator animation (for sidebar)
export const tabIndicatorVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
};

// Price flash animation (up = green, down = red)
export const flashUpVariants: Variants = {
  initial: {
    backgroundColor: "transparent",
  },
  flash: {
    backgroundColor: ["transparent", "rgba(16, 185, 129, 0.2)", "transparent"],
    transition: {
      duration: 1,
      ease: "easeInOut",
    },
  },
};

export const flashDownVariants: Variants = {
  initial: {
    backgroundColor: "transparent",
  },
  flash: {
    backgroundColor: ["transparent", "rgba(244, 63, 94, 0.2)", "transparent"],
    transition: {
      duration: 1,
      ease: "easeInOut",
    },
  },
};

// Shimmer skeleton animation
export const shimmerVariants: Variants = {
  animate: {
    backgroundPosition: ["0% 0%", "100% 0%"],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "linear",
    },
  },
};

// Loading pulse (subtle)
export const pulseVariants: Variants = {
  animate: {
    opacity: [1, 0.5, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

// Tooltip/popover animation
export const tooltipVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
    y: -8,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.2,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: -8,
    transition: {
      duration: 0.15,
      ease: "easeOut",
    },
  },
};
