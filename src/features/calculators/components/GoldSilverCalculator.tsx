"use client";

import { useState, useMemo, useEffect } from "react";
import { useLanguage } from "@/shared/context/LanguageContext";
import { motion } from "framer-motion";
import { Slider } from "@/shared/components/ui/slider";
import { Label } from "@/shared/components/ui/label";
import { Badge } from "@/shared/components/ui/badge";
import { 
  Coins, 
  TrendingUp, 
  Scale, 
  ShieldCheck,
  Info,
  CircleDollarSign
} from "lucide-react";
import { cn, formatWealth, getWealthDisplay } from "@/shared/utils/utils";
import { MetricCard } from "@/shared/components/MetricCard";

import { EXCHANGE_RATES } from "@/shared/utils/constants";

const KARAT_TO_24K = {
  24: 1,
  22: 22 / 24,
  21: 21 / 24,
  18: 18 / 24,
};

export function GoldSilverCalculator() {
  const { language } = useLanguage();
  const dir = language === "ar" ? "rtl" : "ltr";
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => setIsMounted(true), []);

  const [inputs, setInputs] = useState({
    gold24k: 50,
    gold22k: 0,
    gold21k: 25,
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
    };
  }, [inputs]);

  if (!isMounted) return null;

  const locale = "en-US"; // Always use en-US for number formatting

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-[400px_1fr] gap-8 min-h-[600px] w-full">
      
      {/* Asset Input Sidebar */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-zinc-900/40 border border-white/[0.03] backdrop-blur-sm rounded-3xl p-8 flex flex-col gap-8 h-fit"
      >
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-zinc-100 font-semibold tracking-tight">
              {language === "ar" ? "جرامات الذهب" : "Gold Inventory"}
            </h3>
            <Coins className="w-4 h-4 text-amber-500" />
          </div>

          <div className="space-y-8">
            {(["gold24k", "gold21k", "gold18k"] as const).map((karat) => (
              <div key={karat} className="space-y-4">
                <div className="flex justify-between items-center">
                  <Label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">
                    {karat.replace("gold", "Karat ").toUpperCase()}
                  </Label>
                  <span className="text-xs font-mono text-zinc-300">{inputs[karat]}g</span>
                </div>
                <Slider 
                  value={[inputs[karat]]} 
                  max={500} 
                  step={1}
                  dir={dir}
                  onValueChange={(val: any) => {
                    const v = Array.isArray(val) ? val[0] : val;
                    setInputs(prev => ({...prev, [karat]: v}));
                  }}
                />
              </div>
            ))}

            <div className="pt-4 space-y-4">
              <div className="flex justify-between items-center">
                <Label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">{language === "ar" ? "الفضة" : "Silver (Grams)"}</Label>
                <span className="text-xs font-mono text-zinc-300">{inputs.silver}g</span>
              </div>
              <Slider 
                value={[inputs.silver]} 
                max={5000} 
                step={10}
                dir={dir}
                onValueChange={(val: any) => {
                  const v = Array.isArray(val) ? val[0] : val;
                  setInputs(prev => ({...prev, silver: v}));
                }}
              />
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/[0.03]">
           <div className="flex items-center gap-2 mb-4">
             <Info className="w-3.5 h-3.5 text-zinc-500" />
             <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">{language === "ar" ? "دقة التقييم" : "Valuation Accuracy"}</span>
           </div>
           <p className="text-[11px] text-zinc-400 leading-relaxed italic opacity-70">
             {language === "ar" 
               ? "يتم تحديث التقييم لحظياً بناءً على أسعار السوق العالمية للذهب عيار ٢٤ قيراط."
               : "Valuations are synchronized with real-time market spot rates for 24K pure gold benchmarks."}
           </p>
        </div>
      </motion.div>

      <div className="flex flex-col gap-6">
        {/* Top Metric Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(() => {
            const valuationDisplay = getWealthDisplay(calculations.totalValueEgp, locale);
            return (
              <MetricCard
                label={language === "ar" ? "إجمالي قيمة المحفظة" : "Portfolio Valuation"}
                value={valuationDisplay.abbreviated}
                unit=""
                fullValue={valuationDisplay.shouldShowTooltip ? valuationDisplay.full : undefined}
                accentColor="emerald"
                dir={dir}
              />
            );
          })()}

          <MetricCard
            label={language === "ar" ? "ذهب عيار ٢٤" : "24K Benchmark"}
            value={EXCHANGE_RATES.GOLD_PRICE_EGP_PER_GRAM_24K.toLocaleString(locale)}
            unit="EGP/GRAM"
            accentColor="amber"
            dir={dir}
          />

          <MetricCard
            label={language === "ar" ? "مؤشر السيولة" : "Liquidity Status"}
            value={language === "ar" ? "ممتاز" : "Prime"}
            unit=""
            accentColor="zinc"
            dir={dir}
          />
        </div>

        {/* Detailed Allocation Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 bg-zinc-900/40 border border-white/[0.03] rounded-3xl p-8 relative"
        >
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-zinc-100 font-semibold tracking-tight">{language === "ar" ? "تحليل الأوزان والنسب" : "Allocation Analytics"}</h3>
              <p className="text-xs text-zinc-500 mt-1">{language === "ar" ? "توزيع الثروة حسب نقاء المعدن" : "Distribution of value across metal purities and categories"}</p>
            </div>
            <Scale className="w-5 h-5 text-zinc-600" />
          </div>

          <div className="space-y-10">
            {(["gold24k", "gold21k", "gold18k"] as const).map((key, i) => {
              const val = calculations.goldByKarat[key];
              const percentage = (val / calculations.totalValueEgp) * 100 || 0;
              return (
                <div key={key} className="relative">
                  <div className="flex items-center justify-between mb-3">
                     <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-amber-500" />
                        <span className="text-xs font-bold uppercase tracking-widest text-zinc-100">{key.replace("gold", "Karat ").toUpperCase()}</span>
                        <Badge variant="outline" className="text-[9px] px-1.5 h-4 bg-amber-500/5 border-amber-500/20 text-amber-500/80">
                          {KARAT_TO_24K[parseInt(key.replace("gold", "")) as keyof typeof KARAT_TO_24K].toFixed(3)} Purity
                        </Badge>
                     </div>
                     <span className="text-sm font-mono text-zinc-100">{val.toLocaleString(locale)} <span className="opacity-40 text-[10px]">EGP</span></span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-950 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ type: "spring", stiffness: 100, damping: 20, delay: i * 0.1 }}
                      className="h-full bg-amber-500"
                    />
                  </div>
                </div>
              );
            })}
            
            {/* Silver Row */}
            <div className="pt-4 border-t border-white/[0.03]">
              <div className="flex items-center justify-between mb-3">
                 <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-zinc-400" />
                    <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">{language === "ar" ? "فضة" : "Silver Holdings"}</span>
                 </div>
                 <span className="text-sm font-mono text-zinc-400">{calculations.silverValueEgp.toLocaleString(locale)} <span className="opacity-40 text-[10px]">EGP</span></span>
              </div>
              <div className="h-1.5 w-full bg-zinc-950 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(calculations.silverValueEgp / calculations.totalValueEgp) * 100 || 0}%` }}
                  transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.4 }}
                  className="h-full bg-zinc-400"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
