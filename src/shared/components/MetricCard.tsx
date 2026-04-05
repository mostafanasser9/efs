"use client";

import React, { useState } from "react";
import { cn } from "@/shared/utils/utils";
import { motion, AnimatePresence } from "framer-motion";

interface MetricCardProps {
  label: string;
  value: string;
  unit?: string;
  fullValue?: string;
  accentColor?: "emerald" | "amber" | "rose" | "zinc";
  isHighlight?: boolean;
  className?: string;
  dir?: "ltr" | "rtl";
}

export function MetricCard({
  label,
  value,
  unit = "EGP",
  fullValue,
  accentColor = "zinc",
  isHighlight = false,
  className,
  dir = "ltr",
}: MetricCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const accentMap = {
    emerald: "border-emerald-500/20 bg-emerald-500/5 hover:shadow-lg hover:shadow-emerald-500/10",
    amber: "border-amber-500/20 bg-amber-500/5 hover:shadow-lg hover:shadow-amber-500/10",
    rose: "border-rose-500/20 bg-rose-500/5 hover:shadow-lg hover:shadow-rose-500/10",
    zinc: "border-white/[0.03] bg-zinc-900/40",
  };

  const labelColorMap = {
    emerald: "text-emerald-500/80",
    amber: "text-amber-500/80",
    rose: "text-rose-500/80",
    zinc: "text-zinc-500",
  };

  const valueColorMap = {
    emerald: "text-white",
    amber: "text-amber-500",
    rose: "text-rose-400",
    zinc: "text-zinc-100",
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className={cn(
        "rounded-3xl p-6 h-40 flex flex-col justify-between border transition-all duration-500",
        accentMap[accentColor],
        isHighlight && "shadow-lg",
        className
      )}
      dir={dir}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="text-center">
        <p className={cn("text-[10px] font-bold uppercase tracking-widest mb-2", labelColorMap[accentColor])}>
          {label}
        </p>
      </div>

      <div className="flex flex-col gap-1 relative items-center">
        <div className="relative">
          <h4
            className={cn(
              "text-2xl font-bold tracking-tight tabular-nums transition-all duration-200",
              valueColorMap[accentColor]
            )}
          >
            {value}
          </h4>
          <AnimatePresence>
            {isHovered && fullValue && fullValue !== value && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className={cn(
                  "absolute top-full mt-2 bg-zinc-950 border border-zinc-800 rounded-md px-3 py-2 z-10",
                  dir === "rtl" ? "right-0" : "left-0"
                )}
              >
                <p className="text-xs font-mono text-zinc-100 tabular-nums whitespace-nowrap">{fullValue}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <span className={cn("text-xs font-bold text-zinc-500 uppercase tracking-widest", dir === "rtl" ? "ps-1" : "ms-1")}>
          {unit}
        </span>
      </div>
    </motion.div>
  );
}
