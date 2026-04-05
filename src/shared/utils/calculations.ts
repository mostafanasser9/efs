import {
  EXCHANGE_RATES,
  MARKET_METRICS,
  YEARS_DATA,
  WEALTH_PRESERVATION_MODEL,
} from "./constants";

export interface AssetValue {
  egp: number;
  usd: number;
  goldGrams: number;
}

export interface PensionSplit {
  gold: number;
  hardCurrency: number;
  longTerm: number;
}

// Convert EGP to other benchmarks
export function convertEGP(egpAmount: number): AssetValue {
  const usd = egpAmount / EXCHANGE_RATES.USD_TO_EGP;
  const gold24kGrams = egpAmount / EXCHANGE_RATES.GOLD_PRICE_EGP_PER_GRAM_24K;

  return {
    egp: egpAmount,
    usd: parseFloat(usd.toFixed(2)),
    goldGrams: parseFloat(gold24kGrams.toFixed(3)),
  };
}

// Calculate enterprise-grade pension allocation
export function calculatePensionSplit(
  monthlyPension: number
): { amounts: PensionSplit; breakdown: Record<string, any> } {
  const amounts: PensionSplit = {
    gold: (monthlyPension * WEALTH_PRESERVATION_MODEL.GOLD.percent) / 100,
    hardCurrency: (monthlyPension * WEALTH_PRESERVATION_MODEL.HARD_CURRENCY.percent) / 100,
    longTerm: (monthlyPension * WEALTH_PRESERVATION_MODEL.LIQUID_CASH.percent) / 100,
  };

  const breakdown = {
    gold: {
      egp: amounts.gold,
      usd: convertEGP(amounts.gold).usd,
      grams: convertEGP(amounts.gold).goldGrams,
      icon: WEALTH_PRESERVATION_MODEL.GOLD.icon,
      label: WEALTH_PRESERVATION_MODEL.GOLD.label,
    },
    hardCurrency: {
      egp: amounts.hardCurrency,
      usd: convertEGP(amounts.hardCurrency).usd,
      icon: WEALTH_PRESERVATION_MODEL.HARD_CURRENCY.icon,
      label: WEALTH_PRESERVATION_MODEL.HARD_CURRENCY.label,
    },
    longTerm: {
      egp: amounts.longTerm,
      usd: convertEGP(amounts.longTerm).usd,
      icon: WEALTH_PRESERVATION_MODEL.LIQUID_CASH.icon,
      label: WEALTH_PRESERVATION_MODEL.LIQUID_CASH.label,
    },
  };

  return { amounts, breakdown };
}

// Simulate wealth growth using high-fidelity market benchmarks
export function simulateWealthGrowth(initialAmount: number) {
  const years = YEARS_DATA.CURRENT_YEAR - YEARS_DATA.BASE_YEAR;
  const paths = {
    standardSavings: { values: [] as number[], label: "Standard EGP Savings (Inflation Impact)" },
    pensionCertificates: { values: [] as number[], label: "High-Yield Bank Certificates (27%)" },
    diversifiedGoldRealEstate: { values: [] as number[], label: "Diversified Equity (Gold/Real Estate Value Preservation)" },
  };

  let certificateValue = initialAmount;
  let diversifiedValue = initialAmount;

  // Path 1: Savings (EGP devaluation impact)
  for (let i = 0; i <= years; i++) {
    const valueAdjusted = initialAmount / Math.pow(1 + MARKET_METRICS.INFLATION_RATE_EGYPT, i);
    paths.standardSavings.values.push(parseFloat(valueAdjusted.toFixed(2)));
  }

  // Path 2: Certificates of Deposit (Compounding)
  for (let i = 0; i <= years; i++) {
    certificateValue = initialAmount * Math.pow(1 + MARKET_METRICS.SAVINGS_CERTIFICATE_RATE, i);
    paths.pensionCertificates.values.push(parseFloat(certificateValue.toFixed(2)));
  }

  // Path 3: Diversified Preservation (Asset Growth)
  // Weighted blend of Gold and Real Estate Growth (~22% blended)
  const blendedGrowthRate = 0.22;
  for (let i = 0; i <= years; i++) {
    diversifiedValue = initialAmount * Math.pow(1 + blendedGrowthRate, i);
    paths.diversifiedGoldRealEstate.values.push(parseFloat(diversifiedValue.toFixed(2)));
  }

  return paths;
}

// Calculate real purchasing power loss
export function calculatePurchasingPowerLoss(
  initialAmount: number,
  currency: "EGP" | "USD" = "EGP"
): { original: number; current: number; loss: number; lossPercent: number } {
  const years = YEARS_DATA.CURRENT_YEAR - YEARS_DATA.BASE_YEAR;

  if (currency === "EGP") {
    const inflationFactor = Math.pow(
      1 + MARKET_METRICS.INFLATION_RATE_EGYPT,
      years
    );
    const equivalentNeeded = initialAmount * inflationFactor;
    const purchasingPower = initialAmount / inflationFactor;

    return {
      original: initialAmount,
      current: parseFloat(purchasingPower.toFixed(2)),
      loss: parseFloat((initialAmount - purchasingPower).toFixed(2)),
      lossPercent: parseFloat(
        (((initialAmount - purchasingPower) / initialAmount) * 100).toFixed(2)
      ),
    };
  }

  // For USD (using Egypt inflation rate as proxy for international comparison)
  // This assumes USD holding is more stable
  const purchasingPower = initialAmount / Math.pow(1 + 0.03, years); // Global inflation ~3%
  return {
    original: initialAmount,
    current: parseFloat(purchasingPower.toFixed(2)),
    loss: parseFloat((initialAmount - purchasingPower).toFixed(2)),
    lossPercent: parseFloat(
      (((initialAmount - purchasingPower) / initialAmount) * 100).toFixed(2)
    ),
  };
}
