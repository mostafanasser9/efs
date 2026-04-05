// Enterprise-Grade Financial Benchmarks (Static for Stability)
// Last Verified: 2024-Q4
export const EXCHANGE_RATES = {
  USD_TO_EGP: 54.35, // Enterprise Benchmark Rate
  GOLD_PRICE_EGP_PER_GRAM_24K: 8370, // 24K Gold Price in EGP
  SILVER_PRICE_EGP_PER_GRAM: 112, // Silver Price in EGP
};

export const MARKET_METRICS = {
  INFLATION_RATE_EGYPT: 0.325, // 32.5% Annual Inflation Benchmark
  SAVINGS_CERTIFICATE_RATE: 0.27, // 27% High-Yield Certificate Rate
  REAL_ESTATE_APPRECIATION: 0.15, // 15% Annual Real Estate Growth
};

// Year range for simulations and historical comparisons
export const YEARS_DATA = {
  BASE_YEAR: 2022,
  CURRENT_YEAR: new Date().getFullYear(),
};

// Asset allocation models for retirement/wealth preservation
export const WEALTH_PRESERVATION_MODEL = {
  GOLD: { percent: 40, label: "Gold (Bullion/Coins)", icon: "🏅" },
  HARD_CURRENCY: { percent: 30, label: "Hard Currency (USD/EUR)", icon: "💵" },
  LIQUID_CASH: { percent: 30, label: "Liquid Expenses", icon: "🏦" },
};
