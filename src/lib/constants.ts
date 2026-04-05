// Exchange rates and price data (will update these with real data)
// These are approximate values as of 2024-2025
export const EXCHANGE_RATES = {
  EGP_TO_USD: 54, // Central Bank rate (note: black market rates are higher)
  GOLD_PRICE_USD_PER_GRAM: 65, // USD per gram (approximate)
};

export const YEARS_DATA = {
  BASE_YEAR: 2022,
  CURRENT_YEAR: 2026,
  INFLATION_RATE_ANNUAL_EGYPT: 0.28, // ~28% annual inflation in Egypt (2024-2025)
  CERTIFICATE_RATE: 0.27, // ~27% annual CD/Certificate of Deposit rate
};

// Asset allocation suggestions for retirees
export const PENSION_ALLOCATION = {
  GOLD: { percent: 30, label: "Gold (Bullion)", icon: "🏅" },
  HARD_CURRENCY: { percent: 20, label: "Hard Currency (USD/EUR)", icon: "💵" },
  IMMEDIATE: { percent: 50, label: "Daily Expenses", icon: "🍞" },
};
