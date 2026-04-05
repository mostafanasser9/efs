"use client";

import { useState, useMemo } from "react";
import { CurrencyDollarIcon } from "@heroicons/react/24/solid";
import { useLanguage } from "@/shared/context/LanguageContext";
import { motion } from "framer-motion";

import { EXCHANGE_RATES } from "@/shared/lib/constants";

const KARAT_TO_24K = {
  24: 1,
  22: 22 / 24,
  21: 21 / 24,
  18: 18 / 24,
};

export function GoldSilverCalculator() {
  const { language } = useLanguage();

  const [inputs, setInputs] = useState({
    gold24k: 0,
    gold22k: 0,
    gold21k: 0,
    gold18k: 0,
    silver: 0,
  });

  const calculations = useMemo(() => {
    const goldByKarat = {
      gold24k: inputs.gold24k * EXCHANGE_RATES.GOLD_PRICE_EGP_PER_GRAM_24K,
      gold22k: inputs.gold22k * EXCHANGE_RATES.GOLD_PRICE_EGP_PER_GRAM_24K * KARAT_TO_24K[22],
      gold21k: inputs.gold21k * EXCHANGE_RATES.GOLD_PRICE_EGP_PER_GRAM_24K * KARAT_TO_24K[21],
      gold18k: inputs.gold18k * EXCHANGE_RATES.GOLD_PRICE_EGP_PER_GRAM_24K * KARAT_TO_24K[18],
    };

    const goldValueEgp = Object.values(goldByKarat).reduce((a, b) => a + b, 0);
    const silverValueEgp = inputs.silver * EXCHANGE_RATES.SILVER_PRICE_EGP_PER_GRAM;
    const totalValueEgp = goldValueEgp + silverValueEgp;

    return {
      goldByKarat,
      goldValueEgp,
      silverValueEgp,
      totalValueEgp,
      goldValueUsd: goldValueEgp / EXCHANGE_RATES.USD_TO_EGP,
      silverValueUsd: silverValueEgp / EXCHANGE_RATES.USD_TO_EGP,
      totalValueUsd: totalValueEgp / EXCHANGE_RATES.USD_TO_EGP,
    };
  }, [inputs]);

  const handleInputChange = (field: keyof typeof inputs, value: string) => {
    setInputs((prev) => ({
      ...prev,
      [field]: parseFloat(value) || 0,
    }));
  };

  const formatEgp = (val: number) => 
    val.toLocaleString(language === "ar" ? "ar-EG" : "en-US", {
      maximumFractionDigits: 0,
    }) + " EGP";

  return (
    <div className="grid grid-cols-12 gap-8">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="col-span-12 card-premium p-8 md:p-12 relative overflow-hidden group border-amber-500/20"
      >
        {/* Focal Depth Effect */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(251,191,36,0.05),rgba(255,255,255,0))] pointer-events-none" />
        
        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
          <CurrencyDollarIcon className="w-48 h-48 text-amber-400" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <span className="indicator-dot bg-amber-500" />
            <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest">{language === "ar" ? "ذكاء السلع" : "Commodity Intelligence"}</p>
          </div>
          <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest mb-2">{language === "ar" ? "سعر السوق (ذهب عيار ٢٤)" : "Market Benchmark (24K Gold)"}</p>
          <h2 className="text-5xl md:text-6xl font-semibold tracking-[-0.03em] mb-4 text-zinc-100">
            {formatEgp(EXCHANGE_RATES.GOLD_PRICE_EGP_PER_GRAM_24K)}
            <span className="text-2xl text-zinc-400 ms-4 font-medium italic uppercase tracking-widest">{language === "ar" ? "للجرام" : "PER GRAM"}</span>
          </h2>
          <div className="flex items-center gap-6 mt-8 pt-8 border-t border-white/5">
            <div>
              <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest">{language === "ar" ? "سعر الفضة" : "Silver Spot"}</p>
              <p className="text-lg font-semibold text-zinc-100 tracking-tight">{formatEgp(EXCHANGE_RATES.SILVER_PRICE_EGP_PER_GRAM)}</p>
            </div>
            <div>
              <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest">{language === "ar" ? "سعر صرف الدولار" : "USD Reference"}</p>
              <p className="text-lg font-semibold text-zinc-100 tracking-tight">{EXCHANGE_RATES.USD_TO_EGP.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="col-span-12 lg:col-span-4 space-y-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="card-premium p-8"
        >
          <h3 className="text-zinc-100 font-semibold tracking-tight mb-8">{language === "ar" ? "مخزن الأصول" : "Asset Inventory"}</h3>
          <div className="space-y-8">
            <div>
              <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest mb-4">{language === "ar" ? "جرامات الذهب حسب العيار" : "Gold Grams by Karat"}</p>
              <div className="grid grid-cols-2 gap-4">
                {(["gold24k", "gold22k", "gold21k", "gold18k"] as const).map((key) => {
                  const label = key.replace("gold", "").toUpperCase();
                  return (
                    <div key={key}>
                      <label className="block text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2 px-1">
                        {label}
                      </label>
                      <input
                        type="number"
                        value={inputs[key] || ""}
                        onChange={(e) => handleInputChange(key, e.target.value)}
                        placeholder="0"
                        className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:border-white/20 transition-colors"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
            <div>
              <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest mb-4">{language === "ar" ? "الفضة (جرام)" : "Silver (grams)"}</p>
              <input
                type="number"
                value={inputs.silver || ""}
                onChange={(e) => handleInputChange("silver", e.target.value)}
                placeholder="0"
                className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:border-white/20 transition-colors"
              />
            </div>
          </div>
        </motion.div>
      </div>

      <div className="col-span-12 lg:col-span-8 grid grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="col-span-2 card-premium p-8 md:p-12 border-amber-500/10 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(251,191,36,0.03),rgba(255,255,255,0))] pointer-events-none" />
          <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest mb-4">{language === "ar" ? "إجمالي قيمة المحفظة" : "Total Portfolio Value"}</p>
          <h2 className="text-5xl md:text-6xl font-semibold tracking-[-0.03em] text-white">
            {formatEgp(calculations.totalValueEgp)}
          </h2>
          <div className="mt-8 pt-8 border-t border-white/5 grid grid-cols-2 gap-8">
            <div>
              <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest mb-2">{language === "ar" ? "قيمة الذهب" : "Gold Portion"}</p>
              <p className="text-2xl font-semibold text-zinc-100 tracking-tight">{formatEgp(calculations.goldValueEgp)}</p>
            </div>
            <div>
              <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest mb-2">{language === "ar" ? "قيمة الفضة" : "Silver Portion"}</p>
              <p className="text-2xl font-semibold text-zinc-100 tracking-tight">{formatEgp(calculations.silverValueEgp)}</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="col-span-2 card-premium overflow-hidden"
        >
          <div className="px-8 py-6 border-b border-white/5">
            <h3 className="text-zinc-100 font-semibold tracking-tight">{language === "ar" ? "تقييم الذهب حسب العيار" : "Gold Valuation by Karat"}</h3>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5">
                <th className="py-4 px-8 text-zinc-400 font-bold text-[10px] uppercase tracking-widest">{language === "ar" ? "النقاء" : "Purity"}</th>
                <th className="py-4 px-8 text-zinc-400 font-bold text-[10px] uppercase tracking-widest text-right">{language === "ar" ? "القيمة (جنيه)" : "Value (EGP)"}</th>
                <th className="py-4 px-8 text-zinc-400 font-bold text-[10px] uppercase tracking-widest text-right">{language === "ar" ? "حالة السوق" : "Market Status"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {(["gold24k", "gold22k", "gold21k", "gold18k"] as const).map((key) => ({
                gold24k: { label: language === "ar" ? "عيار ٢٤" : "24K Purity", key: "gold24k" },
                gold22k: { label: language === "ar" ? "عيار ٢٢" : "22K High", key: "gold22k" },
                gold21k: { label: language === "ar" ? "عيار ٢١" : "21K Standard", key: "gold21k" },
                gold18k: { label: language === "ar" ? "عيار ١٨" : "18K Fine", key: "gold18k" },
              }[key])).map(({ key, label }) => (
                <tr key={key} className="group hover:bg-white/1 transition-colors">
                  <td className="py-5 px-8 text-zinc-400 font-medium group-hover:text-zinc-100 transition-colors">{label}</td>
                  <td className="py-5 px-8 text-right text-zinc-100 font-semibold tracking-tight">{formatEgp(calculations.goldByKarat[key as keyof typeof calculations.goldByKarat])}</td>
                  <td className="py-5 px-8 text-right">
                    <span className="text-[10px] font-bold text-amber-500/80 uppercase tracking-widest bg-amber-500/5 px-2 py-1 rounded border border-amber-500/10">{language === "ar" ? "معياري" : "Benchmark"}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </div>
  );
}
