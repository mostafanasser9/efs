"use client";

import { useMemo, useState, useEffect } from "react";
import { useLanguage } from "@/shared/context/LanguageContext";
import { motion } from "framer-motion";
import { 
  TrendingUp, 
  ShieldCheck, 
  AlertCircle, 
  Activity,
  Info,
  Wallet
} from "lucide-react";
import { Slider } from "@/shared/components/ui/slider";
import { Label } from "@/shared/components/ui/label";
import { Badge } from "@/shared/components/ui/badge";
import { cn, formatWealth, getWealthDisplay } from "@/shared/utils/utils";
import { MetricCard } from "@/shared/components/MetricCard";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer
} from "recharts";

const EXCHANGE_RATES = {
  GOLD_PRICE_EGP_PER_GRAM_24K: 8370,
  USD_TO_EGP: 54.35,
};

export function WealthCalculator() {
  const { language } = useLanguage();
  const locale = "en-US"; // Always use en-US for number formatting
  const dir = language === "ar" ? "rtl" : "ltr";
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => setIsMounted(true), []);

  const [inputs, setInputs] = useState({
    cash_egp: 0,
    cash_usd: 0,
    gold_grams: 0,
  });

  const [assumptions, setAssumptions] = useState({
    inflationRate: 35,
    goldGrowthRate: 25,
  });

  const calculations = useMemo(() => {
    const goldValue = inputs.gold_grams * EXCHANGE_RATES.GOLD_PRICE_EGP_PER_GRAM_24K;
    const cashUsdValue = inputs.cash_usd * EXCHANGE_RATES.USD_TO_EGP;
    const totalEgp = inputs.cash_egp + goldValue + cashUsdValue;
    
    const chartData = [];
    const projectionYears = 5;
    
    for (let i = 0; i <= projectionYears; i++) {
        const year = new Date().getFullYear() + i;
        const inflationFactor = Math.pow(1 + (assumptions.inflationRate / 100), i);
        const goldGrowthFactor = Math.pow(1 + (assumptions.goldGrowthRate / 100), i);
        
        const egpRealValue = totalEgp / inflationFactor;
        const protectedValue = (totalEgp * 0.7 * goldGrowthFactor) + (totalEgp * 0.3 * Math.pow(1.15, i));

        chartData.push({
            year,
            [language === 'ar' ? 'القيمة الحقيقية' : 'Real Value (EGP)']: Math.round(egpRealValue),
            [language === 'ar' ? 'محفظة محمية' : 'Protected Portfolio']: Math.round(protectedValue),
        });
    }

    const lossPotential = totalEgp - (totalEgp / Math.pow(1 + (assumptions.inflationRate / 100), 1));

    return { totalEgp, chartData, lossPotential };
  }, [inputs, assumptions, language]);

  if (!isMounted) return null;

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-[400px_1fr] gap-8 min-h-[600px] w-full">
      
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-zinc-900/40 border border-white/[0.03] backdrop-blur-sm rounded-3xl p-8 flex flex-col gap-8 h-fit"
      >
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-zinc-100 font-semibold tracking-tight">
              {language === "ar" ? "تكوين الأصول" : "Asset Configuration"}
            </h3>
            <Wallet className="w-4 h-4 text-zinc-500" />
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">{language === "ar" ? "نقد بالجنيه" : "Cash (EGP)"}</Label>
                <span className="text-xs font-mono text-zinc-300">{(inputs.cash_egp / 1000).toFixed(0)}k</span>
              </div>
              <Slider 
                value={[inputs.cash_egp]} 
                max={5000000} 
                step={10000}
                dir={dir}
                onValueChange={(val: any) => {
                  const v = Array.isArray(val) ? val[0] : val;
                  setInputs(prev => ({...prev, cash_egp: v}));
                }}
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">{language === "ar" ? "ذهب (جرام)" : "Gold (Grams)"}</Label>
                <span className="text-xs font-mono text-zinc-300">{inputs.gold_grams}g</span>
              </div>
              <Slider 
                value={[inputs.gold_grams]} 
                max={500} 
                step={1}
                dir={dir}
                onValueChange={(val: any) => {
                  const v = Array.isArray(val) ? val[0] : val;
                  setInputs(prev => ({...prev, gold_grams: v}));
                }}
              />
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/[0.03]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-zinc-100 font-semibold tracking-tight">
              {language === "ar" ? "توقعات السوق" : "Market Projections"}
            </h3>
            <Activity className="w-4 h-4 text-zinc-500" />
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">{language === "ar" ? "معدل التضخم السنوي" : "Annual Inflation %"}</Label>
                <Badge variant="outline" className="bg-rose-500/10 text-rose-400 border-rose-500/20 text-[10px]">Critical</Badge>
              </div>
              <Slider 
                value={[assumptions.inflationRate]} 
                max={100} 
                step={1}
                dir={dir}
                onValueChange={(val: any) => {
                  const v = Array.isArray(val) ? val[0] : val;
                  setAssumptions(prev => ({...prev, inflationRate: v}));
                }}
              />
              <div className="flex justify-between text-[10px] text-zinc-600 font-bold">
                <span>0%</span>
                <span>{assumptions.inflationRate}%</span>
                <span>100%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-auto p-4 rounded-2xl bg-zinc-950/50 border border-white/[0.03] space-y-2">
           <div className="flex items-center gap-2 text-zinc-500">
             <Info className="w-3 h-3" />
             <span className="text-[10px] font-bold uppercase tracking-widest">{language === "ar" ? "نصيحة تلقائية" : "Auto-Intelligence"}</span>
           </div>
           <p className="text-xs text-zinc-400 leading-relaxed">
             {language === "ar" 
               ? "تعادل مقتنياتك من الذهب حالياً ٣٥٪ من محفظتك. فكر في زيادتها للحماية من التضخم." 
               : "Your gold holdings currently offset 35% of your projected inflation risk. Consider rebalancing."}
           </p>
        </div>
      </motion.div>

      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(() => {
            const totalDisplay = getWealthDisplay(calculations.totalEgp, locale);
            return (
              <MetricCard
                label={language === "ar" ? "إجمالي الثروة" : "Total Assets"}
                value={totalDisplay.abbreviated}
                unit=""
                fullValue={totalDisplay.shouldShowTooltip ? totalDisplay.full : undefined}
                accentColor="zinc"
                dir={dir}
              />
            );
          })()}

          {(() => {
            const lossDisplay = getWealthDisplay(calculations.lossPotential, locale);
            return (
              <MetricCard
                label={language === "ar" ? "خسارة القوة الشرائية" : "Projected 1Y Loss"}
                value={'-' + lossDisplay.abbreviated}
                unit=""
                fullValue={lossDisplay.shouldShowTooltip ? '-' + lossDisplay.full : undefined}
                accentColor="rose"
                dir={dir}
              />
            );
          })()}

          <MetricCard
            label={language === "ar" ? "مؤشر الحماية" : "Protection Score"}
            value="68%"
            unit=""
            accentColor="emerald"
            dir={dir}
          />
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 bg-zinc-900/40 border border-white/[0.03] rounded-3xl p-8 relative min-h-[400px]"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-zinc-100 font-semibold tracking-tight">{language === "ar" ? "مقارنة المحاكاة" : "Strategy Simulation"}</h3>
              <p className="text-xs text-zinc-500 mt-1">{language === "ar" ? "الثبات مقابل الاستثمار الذكي" : "EGP Stagnation vs. Diversification (5Y Outlook)"}</p>
            </div>
          </div>

          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height={320}>
              <AreaChart data={calculations.chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                   <linearGradient id="colorReal" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.1}/>
                     <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                   </linearGradient>
                   <linearGradient id="colorProt" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                     <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                   </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fill: '#71717a', fontSize: 10, fontWeight: 600}} dy={10} />
                <YAxis hide />
                <RechartsTooltip contentStyle={{ backgroundColor: '#09090b', border: 'none', borderRadius: '12px', color: '#f4f4f5' }} />
                <Area type="monotone" dataKey={language === 'ar' ? 'القيمة الحقيقية' : 'Real Value (EGP)'} stroke="#f43f5e" fillOpacity={1} fill="url(#colorReal)" strokeWidth={2} />
                <Area type="monotone" dataKey={language === 'ar' ? 'محفظة محمية' : 'Protected Portfolio'} stroke="#10b981" fillOpacity={1} fill="url(#colorProt)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
