"use client";

import { useState, useMemo } from "react";
import { 
  CurrencyDollarIcon, 
  BeakerIcon, 
  InformationCircleIcon 
} from "@heroicons/react/24/outline";
import { useLanguage } from "@/shared/context/LanguageContext";
import { motion } from "framer-motion";

import { EXCHANGE_RATES } from "@/shared/lib/constants";

export function ZakatCalculator() {
  const { language } = useLanguage();
  const [inputs, setInputs] = useState({ 
    cash: 0,
    gold24k: 0, 
    silver: 0 
  });

  const results = useMemo(() => {
    const goldValue = inputs.gold24k * EXCHANGE_RATES.GOLD_PRICE_EGP_PER_GRAM_24K;
    const silverValue = inputs.silver * EXCHANGE_RATES.SILVER_PRICE_EGP_PER_GRAM;
    const totalLiquidAssets = inputs.cash + goldValue + silverValue;
    
    // Zakat is 2.5% of total wealth if it exceeds Nisab (85g Gold)
    const nisabThreshold = 85 * EXCHANGE_RATES.GOLD_PRICE_EGP_PER_GRAM_24K;
    const isEligible = totalLiquidAssets >= nisabThreshold;
    const zakatDue = isEligible ? totalLiquidAssets * 0.025 : 0;

    return {
      totalWealth: totalLiquidAssets,
      zakatDue,
      isEligible,
      nisabThreshold,
      goldValue,
      silverValue
    };
  }, [inputs]);

  const formatEgp = (val: number) => 
    val.toLocaleString(language === "ar" ? "ar-EG" : "en-US", { 
      maximumFractionDigits: 0 
    }) + " EGP";

  const handleInputChange = (field: keyof typeof inputs, value: string) => {
    setInputs(prev => ({ ...prev, [field]: parseFloat(value) || 0 }));
  };

  return (
    <div className="grid grid-cols-12 gap-8">
      {/* Sidebar: Inputs */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="card-premium p-8"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
              <CurrencyDollarIcon className="w-5 h-5 text-amber-500" />
            </div>
            <h3 className="text-zinc-100 font-semibold tracking-tight">
              {language === "ar" ? "الموجودات الزكوية" : "Zakat Assets"}
            </h3>
          </div>

          <div className="space-y-6">
            <div>
              <label className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest block mb-2">
                {language === "ar" ? "السيولة النقدية" : "Cash & Bank"}
              </label>
              <input
                type="number"
                value={inputs.cash || ""}
                onChange={(e) => handleInputChange("cash", e.target.value)}
                placeholder="0"
                className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:border-white/20 transition-colors"
              />
            </div>

            <div>
              <label className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest block mb-2">
                {language === "ar" ? "الذهب (جرام ٢٤)" : "Gold (24K Grams)"}
              </label>
              <input
                type="number"
                value={inputs.gold24k || ""}
                onChange={(e) => handleInputChange("gold24k", e.target.value)}
                placeholder="0"
                className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:border-white/20 transition-colors"
              />
            </div>

            <div>
              <label className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest block mb-2">
                {language === "ar" ? "الفضة (جرام)" : "Silver (Grams)"}
              </label>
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

        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.1 }}
          className="card-premium p-6 bg-zinc-900/20 border-white/5"
        >
          <div className="flex gap-4">
            <InformationCircleIcon className="w-5 h-5 text-zinc-400 shrink-0" />
            <p className="text-[10px] text-zinc-400 leading-relaxed font-bold uppercase tracking-widest opacity-60">
              {language === "ar" 
                ? "تجب الزكاة إذا بلغ مجموع المال النصاب (قيمة ٨٥ جرام ذهب عيار ٢٤) وحال عليه الحول."
                : "Zakat is obligatory if your total liquid assets exceed the Nisab (value of 85g 24K gold) and have been held for one lunar year."}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Main Dashboard: Results */}
      <div className="col-span-12 lg:col-span-8 flex flex-col gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="card-premium p-8 md:p-12 relative overflow-hidden"
        >
          {/* Focal Depth Effect */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.1),rgba(255,255,255,0))] pointer-events-none" />
          
          {/* Subtle glow for eligibility */}
          <div className={`absolute top-0 right-0 w-64 h-64 blur-[120px] transition-colors duration-1000 -z-10 ${
            results.isEligible ? "bg-emerald-500/10" : "bg-zinc-500/5"
          }`} />

          <div className="flex items-center gap-4 mb-10">
            <span className={`indicator-dot ${results.isEligible ? "indicator-success" : "bg-zinc-500 animate-pulse"}`} />
            <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest leading-none">
              {results.isEligible ? (language === "ar" ? "بلغ النصاب" : "Nisab Reached") : (language === "ar" ? "دون النصاب" : "Below Nisab")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest mb-3">
                {language === "ar" ? "مقدار الزكاة المستحقة" : "Zakat Due Today"}
              </p>
              <h2 className="text-5xl font-semibold tracking-[-0.03em] text-zinc-100">
                {formatEgp(results.zakatDue)}
              </h2>
              <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-widest mt-4 opacity-60">
                {language === "ar" ? "محسوبة بنسبة ٢.٥٪ من إجمالي الثروة" : "Calculated at 2.5% of total wealth"}
              </p>
            </div>
            
            <div className="flex flex-col justify-end">
              <div className="pt-6 border-t border-white/5 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest">{language === "ar" ? "إجمالي الثروة" : "Total Wealth"}</span>
                  <span className="text-zinc-100 font-semibold tracking-tight">{formatEgp(results.totalWealth)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest">{language === "ar" ? "قيمة النصاب" : "Nisab Value"}</span>
                  <span className="text-zinc-400 font-semibold tracking-tight">{formatEgp(results.nisabThreshold)}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card-premium p-6">
            <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest mb-4">{language === "ar" ? "السيولة النقدية" : "Cash Position"}</p>
            <p className="text-xl font-semibold tracking-tight text-zinc-100">{formatEgp(inputs.cash)}</p>
          </div>
          <div className="card-premium p-6">
            <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest mb-4">{language === "ar" ? "قيمة الذهب" : "Gold Value"}</p>
            <p className="text-xl font-semibold tracking-tight text-amber-500/90">{formatEgp(results.goldValue)}</p>
            <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mt-1 opacity-60">{inputs.gold24k}g @ {EXCHANGE_RATES.GOLD_PRICE_EGP_PER_GRAM_24K} EGP</p>
          </div>
          <div className="card-premium p-6">
            <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest mb-4">{language === "ar" ? "قيمة الفضة" : "Silver Value"}</p>
            <p className="text-xl font-semibold tracking-tight text-zinc-300">{formatEgp(results.silverValue)}</p>
            <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest mt-1 opacity-60">{inputs.silver}g @ {EXCHANGE_RATES.SILVER_PRICE_EGP_PER_GRAM} EGP</p>
          </div>
        </div>
      </div>
    </div>
  );
}

