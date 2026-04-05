/**
 * Zakat Calculator for Gold and Silver
 * Islamic requirement for charitable giving
 */

export interface ZakatCalculation {
  goldTotal24k: number; // Total gold in 24K equivalent
  zakatAmount24k: number; // Amount owed in 24K grams
  zakatValueEGP: number; // Value of zakat in EGP
  zakatValueUSD: number; // Value of zakat in USD
  nisabMet: boolean; // Whether nisab threshold is met
  nisabThreshold: number; // Minimum amount required (85g for 24K)
}

// Conversion factors to 24K equivalent
const KARAT_TO_24K = {
  24: 1.0,
  22: (22 / 24),
  21: (21 / 24),
  18: (18 / 24),
};

/**
 * Calculate zakat for gold
 * Nisab (minimum threshold): 85 grams of 24K gold
 * Rate: 2.5% of total gold held for a lunar year
 */
export function calculateGoldZakat(
  goldByKarat: { [karat: number]: number },
  pricePerGram24k: number,
  exchangeRate: number
): ZakatCalculation {
  const NISAB_THRESHOLD = 85; // grams of 24K
  const ZAKAT_RATE = 0.025; // 2.5%

  // Convert all gold to 24K equivalent
  let total24kEquivalent = 0;
  Object.entries(goldByKarat).forEach(([karatStr, grams]) => {
    const karat = parseInt(karatStr);
    const factor = KARAT_TO_24K[karat as keyof typeof KARAT_TO_24K] || 1;
    total24kEquivalent += grams * factor;
  });

  // Check if nisab is met
  const nisabMet = total24kEquivalent >= NISAB_THRESHOLD;

  // Calculate zakat amount
  const zakatAmount = nisabMet ? total24kEquivalent * ZAKAT_RATE : 0;

  // Calculate values
  const zakatValueEGP = zakatAmount * pricePerGram24k;
  const zakatValueUSD = zakatValueEGP / exchangeRate;

  return {
    goldTotal24k: parseFloat(total24kEquivalent.toFixed(2)),
    zakatAmount24k: parseFloat(zakatAmount.toFixed(2)),
    zakatValueEGP: parseFloat(zakatValueEGP.toFixed(2)),
    zakatValueUSD: parseFloat(zakatValueUSD.toFixed(2)),
    nisabMet,
    nisabThreshold: NISAB_THRESHOLD,
  };
}

/**
 * Calculate zakat for silver
 * Nisab: 595 grams of silver
 * Rate: 2.5% of total silver held for a lunar year
 */
export function calculateSilverZakat(
  silverGrams: number,
  pricePerGram: number,
  exchangeRate: number
): ZakatCalculation {
  const NISAB_THRESHOLD = 595; // grams
  const ZAKAT_RATE = 0.025; // 2.5%

  const nisabMet = silverGrams >= NISAB_THRESHOLD;
  const zakatAmount = nisabMet ? silverGrams * ZAKAT_RATE : 0;

  const zakatValueEGP = zakatAmount * pricePerGram;
  const zakatValueUSD = zakatValueEGP / exchangeRate;

  return {
    goldTotal24k: silverGrams, // Store as silver grams for reference
    zakatAmount24k: parseFloat(zakatAmount.toFixed(2)),
    zakatValueEGP: parseFloat(zakatValueEGP.toFixed(2)),
    zakatValueUSD: parseFloat(zakatValueUSD.toFixed(2)),
    nisabMet,
    nisabThreshold: NISAB_THRESHOLD,
  };
}

/**
 * Get zakat explanation text in both languages
 */
export function getZakatExplanation(lang: "ar" | "en"): string {
  if (lang === "ar") {
    return `زكاة الذهب والفضة:
• زكاة الذهب تُحسب على أساس عيار 24 فقط، مع تحويل باقي العيارات تلقائياً
• الزكاة تجب فقط على الذهب المُدَّخر أو المعدّ للتجارة، وليست على حلي الزينة
• يشترط مرور عام هجري كامل حتى تصبح الزكاة واجبة
• نصاب الذهب: 85 جرام من عيار 24
• نصاب الفضة: 595 جرام
• معدل الزكاة: 2.5% من المبلغ الإجمالي`;
  } else {
    return `Gold and Silver Zakat:
• Gold zakat is calculated on 24k basis only, other karats converted automatically
• Zakat applies only to hoarded or traded gold, not jewelry
• One lunar year must pass for zakat to become due
• Gold nisab threshold: 85 grams of 24k
• Silver nisab threshold: 595 grams
• Zakat rate: 2.5% of total`;
  }
}
