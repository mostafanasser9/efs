import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, locale: string = "en-US", compact: boolean = false) {
  if (compact && amount >= 1000000) {
    return new Intl.NumberFormat(locale, {
      notation: "compact",
      compactDisplay: "short",
      maximumFractionDigits: 1
    }).format(amount) + " EGP";
  }
  return amount.toLocaleString(locale, { maximumFractionDigits: 0 });
}

/**
 * Smart-Abbreviation Logic:
 * < 1M: Show full number with commas (711,450)
 * >= 1M: Use compact notation (5.2M, 1.3B)
 */
export function formatWealth(value: number, locale: string = "en-US") {
  if (value < 1000000) {
    return new Intl.NumberFormat(locale, {
      maximumFractionDigits: 0,
    }).format(value);
  }
  
  return new Intl.NumberFormat(locale, {
    notation: "compact",
    compactDisplay: "short",
    maximumFractionDigits: 2
  }).format(value);
}

export function getCurrencyFontSize(amount: number) {
  const length = amount.toString().split('.')[0].length;
  if (length > 13) return "text-xl";
  if (length > 10) return "text-2xl";
  return "text-3xl xl:text-4xl";
}

/**
 * Returns both abbreviated and full values for MetricCard hover reveal
 */
export function getWealthDisplay(value: number, locale: string = "en-US") {
  const abbreviated = formatWealth(value, locale);
  const full = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
  }).format(value);

  return {
    abbreviated,
    full,
    shouldShowTooltip: abbreviated !== full
  };
}
