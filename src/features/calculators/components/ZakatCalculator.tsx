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
import { cn, formatWealth, getWealthDisplay } from "@/shared/utils/utils";
import { MetricCard } from "@/shared/components/MetricCard";

import { EXCHANGE_RATES } from "@/shared/utils/constants";

export function ZakatCalculator() {
  const { language } = useLanguage();
  const locale = "en-US"; // Always use en-US for number formatting
  const dir = language === "ar" ? "rtl" : "ltr";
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
                dir={dir}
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
                dir={dir}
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(() => {
            const wealthDisplay = getWealthDisplay(results.totalWealth, locale);
            return (
              <MetricCard
                label={language === "ar" ? "إجمالي الأصول" : "Total Evaluation"}
                value={wealthDisplay.abbreviated}
                unit=""
                fullValue={wealthDisplay.shouldShowTooltip ? wealthDisplay.full : undefined}
                accentColor="emerald"
                dir={dir}
              />
            );
          })()}

          {(() => {
            const nisabDisplay = getWealthDisplay(results.nisabThreshold, locale);
            return (
              <MetricCard
                label={language === "ar" ? "قيمة النصاب" : "Nisab Value"}
                value={nisabDisplay.abbreviated}
                unit=""
                fullValue={nisabDisplay.shouldShowTooltip ? nisabDisplay.full : undefined}
                accentColor="zinc"
                dir={dir}
              />
            );
          })()}

          {(() => {
            const zakatDisplay = getWealthDisplay(results.zakatDue, locale);
            return (
              <MetricCard
                label={language === "ar" ? "الزكاة المستحقة" : "Zakat Due"}
                value={zakatDisplay.abbreviated}
                unit=""
                fullValue={zakatDisplay.shouldShowTooltip ? zakatDisplay.full : undefined}
                accentColor={results.isEligible ? "emerald" : "zinc"}
                dir={dir}
              />
            );
          })()}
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

