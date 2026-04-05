"use client";

import { useMemo, useState } from "react";
import { ChartPieIcon } from "@heroicons/react/24/solid";
import { useLanguage } from "@/shared/context/LanguageContext";
import { motion } from "framer-motion";

import { EXCHANGE_RATES, MARKET_METRICS } from "@/shared/lib/constants";

interface WealthRow {
  year: number;
  keepCashNominal: number;
  keepCashReal: number;
  keepCashInflationFactor: number;
  holdUsd: number;
  holdGold: number;
}

const formatEgp = (value: number, locale: string) =>
  `${value.toLocaleString(locale, { maximumFractionDigits: 0, minimumFractionDigits: 0 })} EGP`;

export function WealthCalculator() {
  const { language } = useLanguage();
  const locale = language === "ar" ? "ar-EG" : "en-US";

  const [inputs, setInputs] = useState({
    cash_egp: 1000000,
    cash_usd: 0,
    gold_grams: 0,
  });

  const [assumptions, setAssumptions] = useState({
    inflationRate: MARKET_METRICS.INFLATION_RATE_EGYPT * 100,
    usdGrowthRate: 15.5,
    goldGrowthRate: 25.0,
  });

  const calculations = useMemo(() => {
    const goldValue = inputs.gold_grams * EXCHANGE_RATES.GOLD_PRICE_EGP_PER_GRAM_24K;
    const cashUsdValue = inputs.cash_usd * EXCHANGE_RATES.USD_TO_EGP;
    const totalEgp = inputs.cash_egp + goldValue + cashUsdValue;
    const totalUsd = totalEgp / EXCHANGE_RATES.USD_TO_EGP;

    const history: WealthRow[] = [];
    const startYear = 2022;

    for (let year = startYear; year <= 2026; year += 1) {
      const yearsElapsed = year - startYear;
      const inflationFactor = Math.pow(1 + (assumptions.inflationRate / 100), yearsElapsed);
      const keepCashNominal = totalEgp;
      const keepCashReal = keepCashNominal / inflationFactor;
      const holdUsd = totalEgp * Math.pow(1 + (assumptions.usdGrowthRate / 100), yearsElapsed);
      const holdGold = totalEgp * Math.pow(1 + (assumptions.goldGrowthRate / 100), yearsElapsed);

      history.push({
        year,
        keepCashNominal,
        keepCashReal,
        keepCashInflationFactor: inflationFactor,
        holdUsd,
        holdGold,
      });
    }

    return { totalEgp, totalUsd, history };
  }, [inputs, assumptions]);

  const handleInputChange = (field: keyof typeof inputs, value: string) => {
    setInputs((prev) => ({
      ...prev,
      [field]: parseFloat(value) || 0,
    }));
  };

  const handleAssumptionChange = (
    field: keyof typeof assumptions,
    value: string
  ) => {
    setAssumptions((prev) => ({
      ...prev,
      [field]: (parseFloat(value) || 0) / 100,
    }));
  };

  return (
    <div className="grid grid-cols-12 gap-8">
      {/* Configuration Column */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="card-premium p-8"
        >
          <h3 className="text-zinc-100 font-semibold tracking-tight mb-6">
            {language === "ar" ? "أصولك الحالية" : "Current Assets"}
          </h3>
          <div className="space-y-6">
            <div>
              <label className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest block mb-2">{language === "ar" ? "نقد بالجنيه" : "Cash (EGP)"}</label>
              <input
                type="number"
                value={inputs.cash_egp || ""}
                onChange={(e) => handleInputChange("cash_egp", e.target.value)}
                placeholder="0"
                className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:border-white/20 transition-colors"
              />
            </div>
            <div>
              <label className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest block mb-2">{language === "ar" ? "نقد بالدولار" : "Cash (USD)"}</label>
              <input
                type="number"
                value={inputs.cash_usd || ""}
                onChange={(e) => handleInputChange("cash_usd", e.target.value)}
                placeholder="0"
                className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:border-white/20 transition-colors"
              />
            </div>
            <div>
              <label className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest block mb-2">{language === "ar" ? "ذهب 24 قيراط (جرام)" : "Gold 24K (grams)"}</label>
              <input
                type="number"
                value={inputs.gold_grams || ""}
                onChange={(e) => handleInputChange("gold_grams", e.target.value)}
                placeholder="0"
                className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:border-white/20 transition-colors"
              />
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="card-premium p-8"
        >
          <h3 className="text-zinc-100 font-semibold tracking-tight mb-6">
            {language === "ar" ? "الافتراضات" : "Parameters"}
          </h3>
          <div className="space-y-6">
            <div>
              <label className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest block mb-2">{language === "ar" ? "التضخم السنوي %" : "Annual Inflation %"}</label>
              <input
                type="number"
                step="0.1"
                value={(assumptions.inflationRate * 100).toFixed(1)}
                onChange={(e) => handleAssumptionChange("inflationRate", e.target.value)}
                className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:border-white/20 transition-colors"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Results Column */}
      <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="card-premium p-8 md:p-12 relative overflow-hidden"
        >
          {/* Focal Depth Effect */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.1),rgba(255,255,255,0))] pointer-events-none" />
          
          <div className="flex items-center gap-4 mb-8">
            <span className="indicator-dot indicator-success" />
            <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest">{language === "ar" ? "القيمة المتوقعة للمحفظة" : "Projected Portfolio Value Today"}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest mb-3">{language === "ar" ? "المحفظة (جنيه)" : "Portfolio (EGP)"}</p>
              <h2 className="text-5xl font-semibold tracking-[-0.03em] text-zinc-100">
                {formatEgp(calculations.totalEgp, locale)}
              </h2>
            </div>
            <div>
              <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest mb-3">{language === "ar" ? "المكافئ (دولار)" : "Equiv (USD)"}</p>
              <h2 className="text-5xl font-semibold tracking-[-0.03em] text-zinc-100">
                ${calculations.totalUsd.toLocaleString("en-US", { maximumFractionDigits: 0 })}
              </h2>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="card-premium overflow-hidden"
        >
          <div className="px-8 pt-8">
            <h3 className="text-zinc-100 font-semibold tracking-tight">{language === "ar" ? "استراتيجية المقارنة" : "Comparison Strategy"}</h3>
            <p className="text-zinc-400 text-sm mt-2">{language === "ar" ? "توقعات بناءً على توزيع الأصول الحالي مقابل أدوات التحوط الأخرى." : "Projection based on current asset allocation vs alternative hedges."}</p>
          </div>
          
          <div className="p-8">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="pb-4 text-zinc-400 font-bold text-[10px] uppercase tracking-widest">{language === "ar" ? "السنة" : "Year"}</th>
                    <th className="pb-4 text-zinc-400 font-bold text-[10px] uppercase tracking-widest">{language === "ar" ? "القيمة الحقيقية للنقد" : "Cash Real Value"}</th>
                    <th className="pb-4 text-zinc-400 font-bold text-[10px] uppercase tracking-widest">{language === "ar" ? "تحوط الدولار" : "USD Hedge"}</th>
                    <th className="pb-4 text-zinc-400 font-bold text-[10px] uppercase tracking-widest text-right">{language === "ar" ? "تحوط الذهب" : "Gold Hedge"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {calculations.history.map((row) => (
                    <tr key={row.year} className="group hover:bg-white/1 transition-colors">
                      <td className="py-4 text-zinc-100 font-medium">{row.year}</td>
                      <td className="py-4 text-rose-500/80 font-semibold">{formatEgp(row.keepCashReal, locale)}</td>
                      <td className="py-4 text-zinc-300 font-semibold">{formatEgp(row.holdUsd, locale)}</td>
                      <td className="py-4 text-amber-500/80 text-right font-bold">{formatEgp(row.holdGold, locale)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
