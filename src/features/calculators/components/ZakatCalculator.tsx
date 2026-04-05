"use client";

import { useState, useMemo, useEffect } from "react";
import { 
  CurrencyDollarIcon, 
  InformationCircleIcon 
} from "@heroicons/react/24/outline";
import { useLanguage } from "@/shared/context/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import { Slider } from "@/shared/components/ui/slider";
import { Label } from "@/shared/components/ui/label";
import { Badge } from "@/shared/components/ui/badge";
import { Wallet, ShieldCheck, Scale, History, Info } from "lucide-react";
import { cn, getCurrencyFontSize, formatWealth } from "@/shared/utils/utils";

import { EXCHANGE_RATES } from "@/shared/utils/constants";

export function ZakatCalculator() {
  const { language } = useLanguage();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => setIsMounted(true), []);

  const [inputs, setInputs] = useState({ 
    cash: 500000,
    gold24k: 100, 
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

  if (!isMounted) return null;

  const locale = language === "ar" ? "ar-EG" : "en-US";

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-[400px_1fr] gap-8 min-h-[600px] w-full">
      
      {/* Configuration Sidebar */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-zinc-900/40 border border-white/[0.03] backdrop-blur-sm rounded-3xl p-8 flex flex-col gap-8 h-fit"
      >
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-zinc-100 font-semibold tracking-tight">
              {language === "ar" ? "الأصول السائلة" : "Liquid Holdings"}
            </h3>
            <Wallet className="w-4 h-4 text-zinc-500" />
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">{language === "ar" ? "نقد ومدخرات" : "Cash & Savings"}</Label>
                <span className="text-xs font-mono text-zinc-300">{(inputs.cash / 1000).toFixed(0)}k</span>
              </div>
              <Slider 
                value={[inputs.cash]} 
                max={5000000} 
                step={10000}
                onValueChange={(val: any) => {
                  const v = Array.isArray(val) ? val[0] : val;
                  setInputs(prev => ({...prev, cash: v}));
                }}
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">{language === "ar" ? "ذهب (عيار ٢٤)" : "Gold (24K Grams)"}</Label>
                <span className="text-xs font-mono text-zinc-300">{inputs.gold24k}g</span>
              </div>
              <Slider 
                value={[inputs.gold24k]} 
                max={500} 
                step={1}
                onValueChange={(val: any) => {
                  const v = Array.isArray(val) ? val[0] : val;
                  setInputs(prev => ({...prev, gold24k: v}));
                }}
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">{language === "ar" ? "فضة (جرام)" : "Silver (Grams)"}</Label>
                <span className="text-xs font-mono text-zinc-300">{inputs.silver}g</span>
              </div>
              <Slider 
                value={[inputs.silver]} 
                max={5000} 
                step={10}
                onValueChange={(val: any) => {
                  const v = Array.isArray(val) ? val[0] : val;
                  setInputs(prev => ({...prev, silver: v}));
                }}
              />
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/[0.03]">
          <div className="flex items-center justify-between mb-4 text-zinc-500">
             <div className="flex items-center gap-2">
               <Info className="w-4 h-4" />
               <span className="text-[10px] font-bold uppercase tracking-widest">{language === "ar" ? "دليل النصاب" : "Nisab Guide"}</span>
             </div>
             <Badge variant="outline" className="text-[10px] border-zinc-800">{language === "ar" ? "إسلامي" : "Sharia"}</Badge>
          </div>
          <p className="text-[11px] text-zinc-400 leading-relaxed italic">
            {language === "ar" 
              ? "يُحسب النصاب بناءً على قيمة ٨٥ جراماً من الذهب عيار ٢٤ قيراط وفقاً لأسعار السوق الحالية."
              : "Nisab is automatically recalculated based on the current market value of 85g of 24K gold."}
          </p>
        </div>
      </motion.div>

      {/* Main Analysis Engine */}
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div whileHover={{ y: -2 }} className="bg-emerald-500/5 border border-emerald-500/10 rounded-3xl p-8 h-40 flex flex-col justify-between relative overflow-hidden group">
            <p className="text-[10px] text-emerald-500/80 font-bold uppercase tracking-widest mb-1">{language === "ar" ? "إجمالي الأصول" : "Total Evaluation"}</p>
            <div className="flex flex-col gap-0 border-l-2 border-emerald-500/20 pl-4">
              <h4 className={cn(
                "font-bold text-white tracking-tight tabular-nums transition-all duration-300",
                getCurrencyFontSize(results.totalWealth)
              )}>
                {formatWealth(results.totalWealth, locale)}
              </h4>
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">EGP Liquid</span>
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -2 }} className="bg-zinc-900/40 border border-white/[0.03] rounded-3xl p-8 h-40 flex flex-col justify-between relative">
            <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">{language === "ar" ? "قيمة النصاب" : "Nisab Value"}</p>
            <div className="flex flex-col gap-0 border-l-2 border-white/5 pl-4">
              <h4 className={cn(
                 "font-bold text-zinc-100 tracking-tight tabular-nums transition-all duration-300",
                 getCurrencyFontSize(results.nisabThreshold)
              )}>
                {formatWealth(results.nisabThreshold, locale)}
              </h4>
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">EGP</span>
            </div>
            <div className={`mt-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border w-fit ${
              results.isEligible ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-500" : "bg-zinc-500/10 border-zinc-500/20 text-zinc-500"
            }`}>
               <span className="text-[10px] font-bold uppercase tracking-widest">
                 {results.isEligible ? (language === "ar" ? "مستحق" : "Obligatory") : (language === "ar" ? "غير مستحق" : "Below Limit")}
               </span>
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -2 }} className={`rounded-3xl p-8 h-40 flex flex-col justify-between border transition-all duration-500 ${
            results.isEligible ? "bg-emerald-500/10 border-emerald-500/20 shadow-lg shadow-emerald-500/10" : "bg-zinc-900/40 border-white/[0.03]"
          }`}>
            <div className="flex items-center justify-between mb-1">
              <p className={`text-[10px] font-bold uppercase tracking-widest ${results.isEligible ? "text-emerald-500" : "text-zinc-500"}`}>
                {language === "ar" ? "الزكاة المستحقة" : "Zakat Due"}
              </p>
              <ShieldCheck className={`w-4 h-4 ${results.isEligible ? "text-emerald-500" : "text-zinc-500"}`} />
            </div>
            <div className={`flex flex-col gap-0 border-l-2 ${results.isEligible ? "border-emerald-500/50" : "border-white/5"} pl-4`}>
              <h4 className={cn(
                 "font-bold tracking-tight tabular-nums transition-all duration-300",
                 results.isEligible ? "text-emerald-400" : "text-zinc-500 opacity-50",
                 getCurrencyFontSize(results.zakatDue)
              )}>
                {formatWealth(results.zakatDue, locale)}
              </h4>
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">EGP Contribution</span>
            </div>
          </motion.div>
        </div>

        {/* Detailed Breakdown Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 bg-zinc-900/40 border border-white/[0.03] rounded-3xl p-8 relative"
        >
          <div className="flex items-center justify-between mb-10">
            <div>
              <h3 className="text-zinc-100 font-semibold tracking-tight">
                {language === "ar" ? "تحليل الموجودات" : "Purification Breakdown"}
              </h3>
              <p className="text-xs text-zinc-500 mt-1">
                {language === "ar" ? "توزيع الأصول الخاضعة للزكاة" : "How your total contribution is distributed across asset classes"}
              </p>
            </div>
            <Scale className="w-5 h-5 text-zinc-600" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { label: language === 'ar' ? 'النقد' : 'Cash', value: inputs.cash, color: 'text-zinc-100', bg: 'bg-zinc-100/10' },
              { label: language === 'ar' ? 'الذهب' : 'Gold', value: results.goldValue, color: 'text-amber-500', bg: 'bg-amber-500/10' },
              { label: language === 'ar' ? 'الفضة' : 'Silver', value: results.silverValue, color: 'text-zinc-300', bg: 'bg-zinc-300/10' }
            ].map((asset, i) => (
              <div key={i} className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">{asset.label}</span>
                  <span className={`text-xs font-mono ${asset.color}`}>
                    {((asset.value / results.totalWealth) * 100 || 0).toFixed(1)}%
                  </span>
                </div>
                <div className="h-1.5 w-full bg-zinc-950 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(asset.value / results.totalWealth) * 100 || 0}%` }}
                    transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 + (i * 0.1) }}
                    className={`h-full ${asset.bg.replace('/10', '')}`} 
                  />
                </div>
                <p className={`text-sm font-semibold ${asset.color}`}>{asset.value.toLocaleString(locale)} <span className="text-[10px] opacity-40">EGP</span></p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 rounded-2xl bg-zinc-950/50 border border-white/[0.03] flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
               <History className="w-4 h-4 text-emerald-500" />
            </div>
            <div>
              <h5 className="text-[10px] font-bold uppercase tracking-widest text-emerald-500 mb-1">
                {language === "ar" ? "قاعدة الحول" : "Lunar Year Rule"}
              </h5>
              <p className="text-xs text-zinc-400 leading-relaxed">
                {language === "ar"
                  ? "تذكر أن الزكاة تجب فقط على الأموال التي حال عليها الحول (سنة هجرية كاملة) وهي في حوزتك."
                  : "Calculation assumes this wealth has been held for one complete Lunar year (Hawl) and remains above Nisab."}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

