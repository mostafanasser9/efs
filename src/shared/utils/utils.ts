import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Smart-Abbreviation Logic with Egyptian Fintech Formatting:
 * Always uses English numerals (0-9) consistently
 * < 1M: Show full number (104,129,481 EGP or 104,129,481 ج.م.)
 * >= 1M: Use compact notation (5.2M EGP or 5م ج.م.)
 */
export function formatWealth(value: number, locale: string = "en-US") {
  const isArabic = locale === "ar-EG" || locale === "ar";
  
  // Format numbers with English numerals
  if (value < 1000000) {
    const formatted = new Intl.NumberFormat("en-US", {
      maximumFractionDigits: 0,
    }).format(value);
    return isArabic ? `${formatted}\u00A0ج.م.` : `${formatted} EGP`;
  }
  
  if (value < 1000000000) {
    // Millions: 5.2M EGP or 5م ج.م.
    const millions = value / 1000000;
    const formatted = millions.toFixed(1);
    const suffix = isArabic ? `م\u00A0ج.م.` : `M EGP`;
    return `${formatted}${suffix}`;
  }
  
  // Billions: 1.3B EGP or 1.3ب ج.م.
  const billions = value / 1000000000;
  const formatted = billions.toFixed(1);
  const suffix = isArabic ? `ب\u00A0ج.م.` : `B EGP`;
  return `${formatted}${suffix}`;
}

/**
 * Returns both abbreviated and full values for MetricCard hover reveal
 * Always uses English numerals (0-9) in both English and Arabic modes
 */
export function getWealthDisplay(value: number, locale: string = "en-US") {
  const isArabic = locale === "ar-EG" || locale === "ar";
  const abbreviated = formatWealth(value, locale);
  
  // Full value always shows complete English numerals with appropriate suffix
  const fullFormatted = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(value);
  const full = isArabic ? `${fullFormatted}\u00A0ج.م.` : `${fullFormatted} EGP`;

  return {
    abbreviated,
    full,
    shouldShowTooltip: abbreviated !== full
  };
}
