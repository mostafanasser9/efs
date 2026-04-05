"use client";

import { useMemo, useState, useEffect } from "react";
import { useLanguage } from "@/shared/context/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import { Slider } from "@/shared/components/ui/slider";
import { Label } from "@/shared/components/ui/label";
import { Badge } from "@/shared/components/ui/badge";
import { 
  TrendingUp, 
  Calendar, 
  Wallet, 
  LineChart, 
  Info,
  ArrowUpRight,
  Target
} from "lucide-react";
import { cn, getCurrencyFontSize, formatWealth } from "@/shared/utils/utils";

import { MARKET_METRICS } from "@/shared/utils/constants";

export function CompoundInterestBeta() {
  const { language } = useLanguage();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => setIsMounted(true), []);

  const [input, setInput] = useState({
    principal: 1000000,
    annualRate: MARKET_METRICS.SAVINGS_CERTIFICATE_RATE * 100,
    years: 10,
    monthlyContribution: 5000,
  });

  const projection = useMemo(() => {
    const r = input.annualRate / 100;
    const t = input.years;
    const p = input.principal;
    const pm = input.monthlyContribution;

    let balance = p;
    const monthlyRate = r / 12;
    const schedule: Array<{
      year: number;
      interest: number;
      contribution: number;
      balance: number;
    }> = [];

    for (let year = 1; year <= t; year += 1) {
      let yearlyInterest = 0;
      let yearlyContribution = 0;
      for (let month = 1; month <= 12; month += 1) {
        const interestThisMonth = balance * monthlyRate;
        balance += interestThisMonth + pm;
        yearlyInterest += interestThisMonth;
        yearlyContribution += pm;
      }
      schedule.push({ 
        year, 
        interest: yearlyInterest, 
        contribution: yearlyContribution, 
        balance 
      });
    }

    return {
      schedule,
      finalValue: balance,
      totalInterest: balance - (p + pm * 12 * t),
      totalContribution: p + (pm * 12 * t)
    };
  }, [input]);

  if (!isMounted) return null;

  const locale = language === "ar" ? "ar-EG" : "en-US";

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-[400px_1fr] gap-8 min-h-[600px] w-full">
      
      {/* Parameters Sidebar */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-zinc-900/40 border border-white/[0.03] backdrop-blur-sm rounded-3xl p-8 flex flex-col gap-8 h-fit"
      >
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-zinc-100 font-semibold tracking-tight">
              {language === "ar" ? "معايير الاستثمار" : "Investment Strategy"}
            </h3>
            <Target className="w-4 h-4 text-emerald-500" />
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">
                  {language === "ar" ? "رأس المال المبدئي" : "Initial Principal"}
                </Label>
                <span className="text-xs font-mono text-zinc-300">{(input.principal / 1000).toFixed(0)}k EGP</span>
              </div>
              <Slider 
                value={[input.principal]} 
                max={5000000} 
                step={50000}
                onValueChange={(val: any) => {
                  const v = Array.isArray(val) ? val[0] : val;
                  setInput(prev => ({...prev, principal: v}));
                }}
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">
                  {language === "ar" ? "العائد السنوي المتوقع (%)" : "Expected APY (%)"}
                </Label>
                <Badge variant="outline" className="font-mono text-[10px] border-emerald-500/20 text-emerald-500">
                  {input.annualRate.toFixed(1)}%
                </Badge>
              </div>
              <Slider 
                value={[input.annualRate]} 
                max={40} 
                step={0.5}
                onValueChange={(val: any) => {
                  const v = Array.isArray(val) ? val[0] : val;
                  setInput(prev => ({...prev, annualRate: v}));
                }}
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">
                  {language === "ar" ? "مدة الاستثمار (سنة)" : "Duration (Years)"}
                </Label>
                <span className="text-xs font-mono text-zinc-300">{input.years}Y</span>
              </div>
              <Slider 
                value={[input.years]} 
                max={40} 
                step={1}
                onValueChange={(val: any) => {
                  const v = Array.isArray(val) ? val[0] : val;
                  setInput(prev => ({...prev, years: v}));
                }}
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">
                  {language === "ar" ? "الإيداع الشهري" : "Monthly Top-up"}
                </Label>
                <span className="text-xs font-mono text-zinc-300">{(input.monthlyContribution / 1000).toFixed(0)}k EGP</span>
              </div>
              <Slider 
                value={[input.monthlyContribution]} 
                max={100000} 
                step={1000}
                onValueChange={(val: any) => {
                  const v = Array.isArray(val) ? val[0] : val;
                  setInput(prev => ({...prev, monthlyContribution: v}));
                }}
              />
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/[0.03]">
           <div className="flex items-center gap-2 mb-4">
             <Info className="w-3.5 h-3.5 text-zinc-500" />
             <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">{language === "ar" ? "خلفية رياضية" : "Mathematical Logic"}</span>
           </div>
           <p className="text-[11px] text-zinc-400 leading-relaxed italic opacity-70">
             {language === "ar" 
               ? "تستخدم النمذجة معادلة الفائدة المركبة الشهرية لضمان أدق النتائج المالية المتوقعة."
               : "Calculations utilize monthly compounding cycles to reflect real-world financial instrument behaviors accurately."}
           </p>
        </div>
      </motion.div>

      <div className="flex flex-col gap-6">
        {/* Metric Highlight Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div whileHover={{ y: -2 }} className="bg-emerald-500/5 border border-emerald-500/10 rounded-3xl p-8 h-40 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
               <TrendingUp className="w-12 h-12 text-emerald-500" />
            </div>
            <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest mb-1">{language === "ar" ? "القيمة المستقبلية" : "Projected Maturity"}</p>
            <div className="flex flex-col gap-0 border-l-2 border-emerald-500/20 pl-4">
              <h4 className={cn(
                "font-bold text-white tracking-tight tabular-nums transition-all duration-300",
                getCurrencyFontSize(projection.finalValue)
              )}>
                {formatWealth(projection.finalValue, locale)}
              </h4>
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">EGP</span>
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -2 }} className="bg-zinc-900/40 border border-white/[0.03] rounded-3xl p-8 h-40 flex flex-col justify-between">
             <div className="flex items-center justify-between mb-1">
               <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{language === "ar" ? "إجمالي الفوائد" : "Net Interest"}</p>
               <ArrowUpRight className="w-4 h-4 text-emerald-500" />
             </div>
             <div className="flex flex-col gap-0 border-l-2 border-emerald-500/20 pl-4">
               <h4 className={cn(
                 "font-bold text-emerald-500 tracking-tight tabular-nums transition-all duration-300",
                 getCurrencyFontSize(projection.totalInterest)
               )}>
                 {formatWealth(projection.totalInterest, locale)}
               </h4>
               <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">EGP</span>
             </div>
          </motion.div>

          <motion.div whileHover={{ y: -2 }} className="bg-zinc-900/40 border border-white/[0.03] rounded-3xl p-8 h-40 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-1">
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{language === "ar" ? "كفاءة النمو" : "Growth Multiplier"}</p>
              <LineChart className="w-4 h-4 text-zinc-400/50" />
            </div>
            <h4 className="text-3xl font-bold text-zinc-100 tracking-tight whitespace-nowrap tabular-nums transition-all duration-300">
              {(projection.finalValue / projection.totalContribution).toFixed(2)}<span className="text-sm text-zinc-500 ms-1 uppercase">x</span>
            </h4>
          </motion.div>
        </div>

        {/* Wealth Accumulation Chart/Table */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 bg-zinc-900/40 border border-white/[0.03] rounded-3xl p-8 relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-zinc-100 font-semibold tracking-tight">{language === "ar" ? "مخطط التراكم السنوي" : "Annual Accumulation Path"}</h3>
              <p className="text-xs text-zinc-500 mt-1">{language === "ar" ? "تحليل نمو الثروة عبر الزمن" : "Detailed breakdown of interest vs principal contribution"}</p>
            </div>
            <Calendar className="w-5 h-5 text-zinc-600" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/[0.03]">
                  <th className="py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{language === "ar" ? "السنة" : "Year"}</th>
                  <th className="py-4 text-right text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{language === "ar" ? "الفائدة السنوية" : "Annual Interest"}</th>
                  <th className="py-4 text-right text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{language === "ar" ? "الرصيد التراكمي" : "Cumulative Balance"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.03]">
                <AnimatePresence mode="popLayout">
                  {projection.schedule.map((row, i) => (
                     <motion.tr 
                      key={row.year}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="group hover:bg-white/[0.02] transition-colors"
                     >
                       <td className="py-4">
                         <Badge variant="outline" className="font-mono text-[11px] bg-zinc-950 border-white/5">Y{row.year}</Badge>
                       </td>
                       <td className="py-4 text-right font-mono text-xs text-emerald-500">+{row.interest.toLocaleString(locale)}</td>
                       <td className="py-4 text-right font-mono text-xs text-zinc-100 font-semibold">{row.balance.toLocaleString(locale)}</td>
                     </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

