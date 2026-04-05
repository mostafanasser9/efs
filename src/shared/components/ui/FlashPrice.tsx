import { ReactNode } from "react";
import { motion, Variants } from "framer-motion";

interface FlashPriceProps {
  value: string | number;
  previousValue?: string | number;
  children?: ReactNode;
  className?: string;
  direction?: "up" | "down" | "none";
  animate?: boolean;
}

const flashUpVariants: Variants = {
  initial: {
    backgroundColor: "transparent",
  },
  animate: {
    backgroundColor: [
      "transparent",
      "rgba(16, 185, 129, 0.15)",
      "transparent",
    ],
    transition: {
      duration: 1,
      ease: "easeInOut",
    },
  },
};

const flashDownVariants: Variants = {
  initial: {
    backgroundColor: "transparent",
  },
  animate: {
    backgroundColor: [
      "transparent",
      "rgba(244, 63, 94, 0.15)",
      "transparent",
    ],
    transition: {
      duration: 1,
      ease: "easeInOut",
    },
  },
};

/**
 * Price Display Component with Flash Animation
 * Features:
 * - Automatic detection of price direction (up/down)
 * - Green flash on price increase
 * - Red flash on price decrease
 * - Physics-based easing
 * - Proper text hierarchy
 */
export function FlashPrice({
  value,
  previousValue,
  children,
  className = "",
  direction = "none",
  animate = true,
}: FlashPriceProps) {
  // Auto-detect direction if previousValue provided
  let flashDirection = direction;
  if (previousValue && direction === "none") {
    const prev = typeof previousValue === "string" ? parseFloat(previousValue) : previousValue;
    const curr = typeof value === "string" ? parseFloat(value) : value;
    flashDirection = curr > prev ? "up" : curr < prev ? "down" : "none";
  }

  const variants =
    flashDirection === "up"
      ? flashUpVariants
      : flashDirection === "down"
        ? flashDownVariants
        : undefined;

  return (
    <motion.span
      variants={variants}
      initial="initial"
      animate={animate && variants ? "animate" : "initial"}
      className={`
        px-2 py-1 rounded-md transition-all duration-200
        ${
          flashDirection === "up"
            ? "text-success"
            : flashDirection === "down"
              ? "text-alert"
              : "text-zinc-100"
        }
        ${className}
      `}
    >
      {children || value}
    </motion.span>
  );
}

/**
 * Trend Indicator Component
 * Shows price trend with appropriate colors
 */
export function TrendIndicator({
  value,
  positive,
  className = "",
}: {
  value: string | number;
  positive?: boolean;
  className?: string;
}) {
  const isPositive = positive ?? (typeof value === "string" ? !value.startsWith("-") : value >= 0);

  return (
    <div
      className={`
        inline-flex items-center gap-1 text-sm font-semibold
        ${isPositive ? "text-success" : "text-alert"}
        ${className}
      `}
    >
      {isPositive ? (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M7 14l5-5 5 5z" />
        </svg>
      ) : (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M7 10l5 5 5-5z" />
        </svg>
      )}
      <span>{value}</span>
    </div>
  );
}
