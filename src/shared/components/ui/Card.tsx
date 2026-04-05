import { ReactNode } from "react";
import { motion, MotionProps } from "framer-motion";

interface CardProps extends MotionProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

/**
 * Modern Card Component with Linear Design
 * Features:
 * - Razor-sharp 1px borders with zinc-800/50
 * - Solid dark background with minimalist backdrop blur
 * - Optional magnetic hover effect (scale 1.01x)
 * - Physics-based easing
 * - Proper padding and spacing alignment
 */
export function Card({
  children,
  className = "",
  hover = false,
  ...props
}: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.01 } : undefined}
      transition={{ duration: 0.2, ease: "easeInOut" }}
      className={`
        rounded-lg 
        border border-zinc-800/50 
        bg-zinc-900/50 
        backdrop-blur-sm
        transition-all duration-200
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * Elevated Card - For premium content areas
 * Features:
 * - Increased backdrop blur for emphasis
 * - Slightly more opaque background
 * - Enhanced border definition on hover
 */
export function CardElevated({
  children,
  className = "",
  hover = true,
  ...props
}: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.01 } : undefined}
      transition={{ duration: 0.2, ease: "easeInOut" }}
      className={`
        rounded-lg 
        border border-zinc-800/50 
        bg-zinc-900/60 
        backdrop-blur-xl
        hover:border-zinc-700/70
        transition-all duration-200
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * Glass Card - For layered/premium sections
 */
export function CardGlass({
  children,
  className = "",
  hover = false,
  ...props
}: CardProps) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.01 } : undefined}
      transition={{ duration: 0.2, ease: "easeInOut" }}
      className={`
        rounded-lg 
        border border-zinc-700/30 
        bg-zinc-900/40 
        backdrop-blur-2xl
        transition-all duration-200
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  );
}
