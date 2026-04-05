import {
  EXCHANGE_RATES,
  YEARS_DATA,
  PENSION_ALLOCATION,
} from "./constants";

export interface AssetValue {
  egp: number;
  usd: number;
  goldGrams: number;
}

export interface PensionSplit {
  gold: number;
  hardCurrency: number;
  immediate: number;
}

// Convert EGP to other currencies
export function convertEGP(egpAmount: number): AssetValue {
  const usd = egpAmount / EXCHANGE_RATES.EGP_TO_USD;
  const goldGrams = usd / EXCHANGE_RATES.GOLD_PRICE_USD_PER_GRAM;

  return {
    egp: egpAmount,
    usd: parseFloat(usd.toFixed(2)),
    goldGrams: parseFloat(goldGrams.toFixed(2)),
  };
}

// Calculate pension allocation
export function calculatePensionSplit(
  monthlyPension: number
): { amounts: PensionSplit; breakdown: Record<string, any> } {
  const amounts: PensionSplit = {
    gold: (monthlyPension * PENSION_ALLOCATION.GOLD.percent) / 100,
    hardCurrency:
      (monthlyPension * PENSION_ALLOCATION.HARD_CURRENCY.percent) / 100,
    immediate: (monthlyPension * PENSION_ALLOCATION.IMMEDIATE.percent) / 100,
  };

  const breakdown = {
    gold: {
      egp: amounts.gold,
      usd: convertEGP(amounts.gold).usd,
      grams: convertEGP(amounts.gold).goldGrams,
      icon: PENSION_ALLOCATION.GOLD.icon,
      label: PENSION_ALLOCATION.GOLD.label,
    },
    hardCurrency: {
      egp: amounts.hardCurrency,
      usd: convertEGP(amounts.hardCurrency).usd,
      icon: PENSION_ALLOCATION.HARD_CURRENCY.icon,
      label: PENSION_ALLOCATION.HARD_CURRENCY.label,
    },
    immediate: {
      egp: amounts.immediate,
      usd: convertEGP(amounts.immediate).usd,
      icon: PENSION_ALLOCATION.IMMEDIATE.icon,
      label: PENSION_ALLOCATION.IMMEDIATE.label,
    },
  };

  return { amounts, breakdown };
}

// Simulate wealth growth through different investment paths
export function simulateWealthGrowth(initialAmount: number) {
  const years = YEARS_DATA.CURRENT_YEAR - YEARS_DATA.BASE_YEAR;
  const paths = {
    savingsAccount: { values: [] as number[], label: "Savings Account (No Growth)" },
    certificateOfDeposit: { values: [] as number[], label: "Certificates of Deposit" },
    goldAndAssets: { values: [] as number[], label: "Gold & Real Assets" },
  };

  let savingsValue = initialAmount;
  let cdValue = initialAmount;
  let goldValue = initialAmount;

  // Path 1: Savings account (loses to inflation)
  for (let i = 0; i <= years; i++) {
    const inflationAdjusted =
      initialAmount / Math.pow(1 + YEARS_DATA.INFLATION_RATE_ANNUAL_EGYPT, i);
    paths.savingsAccount.values.push(parseFloat(inflationAdjusted.toFixed(2)));
  }

  // Path 2: Certificates of Deposit
  for (let i = 0; i <= years; i++) {
    cdValue = initialAmount * Math.pow(1 + YEARS_DATA.CERTIFICATE_RATE, i);
    paths.certificateOfDeposit.values.push(parseFloat(cdValue.toFixed(2)));
  }

  // Path 3: Gold and Real Assets (historical Egyptian gold returns ~5-8% annually)
  // Using conservative 6% annual return (less than inflation, but preserving value)
  const goldReturnRate = 0.06;
  for (let i = 0; i <= years; i++) {
    goldValue = initialAmount * Math.pow(1 + goldReturnRate, i);
    paths.goldAndAssets.values.push(parseFloat(goldValue.toFixed(2)));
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
      1 + YEARS_DATA.INFLATION_RATE_ANNUAL_EGYPT,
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
