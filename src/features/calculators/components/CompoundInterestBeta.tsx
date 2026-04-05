"use client";

import { useMemo, useState } from "react";
import { ArrowTrendingUpIcon } from "@heroicons/react/24/solid";
import { useLanguage } from "@/shared/context/LanguageContext";
import { motion } from "framer-motion";

import { MARKET_METRICS } from "@/shared/lib/constants";

export function CompoundInterestBeta() {
  const { language } = useLanguage();
  const locale = language === "ar" ? "ar-EG" : "en-US";

  const [input, setInput] = useState({
    principal: 1000000,
    annualRate: MARKET_METRICS.SAVINGS_CERTIFICATE_RATE * 100,
    years: 5,
    compoundsPerYear: 12,
    monthlyContribution: 0,
  });

  const projection = useMemo(() => {
    const r = input.annualRate / 100;
    const n = input.compoundsPerYear;
    const t = input.years;
    const p = input.principal;
    const pm = input.monthlyContribution;

    let balance = p;
    const monthlyRate = r / 12;
    const schedule: Array<{
      year: number;
      startBalance: number;
      contribution: number;
      interest: number;
      endBalance: number;
    }> = [];

    for (let year = 1; year <= t; year += 1) {
      const startBalance = balance;
      let contribution = 0;
      for (let month = 1; month <= 12; month += 1) {
        balance += pm;
        contribution += pm;
        balance *= 1 + monthlyRate;
      }
      const endBalance = balance;
      const interest = endBalance - startBalance - contribution;
      schedule.push({ year, startBalance, contribution, interest, endBalance });
    }

    const futureValueNoContribution = p * Math.pow(1 + r / n, n * t);

    return {
      schedule,
      finalValue: balance,
      futureValueNoContribution,
      totalContribution: p + pm * 12 * t,
      totalInterest: balance - (p + pm * 12 * t),
      formula: `A = P(1 + r/n)^(nt)`,
    };
  }, [input]);

  const onChange = (field: keyof typeof input, value: string) => {
    setInput((prev) => ({
      ...prev,
      [field]: parseFloat(value) || 0,
    }));
  };

  const egp = (v: number) => `${v.toLocaleString(locale, { maximumFractionDigits: 0 })} EGP`;

  return (
    <div className="grid grid-cols-12 gap-8">
      {/* Header spanning all 12 columns */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="col-span-12 card-premium p-8 md:p-12 relative overflow-hidden group border-amber-500/20"
      >
        {/* Focal Depth Effect */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(251,191,36,0.05),rgba(255,255,255,0))] pointer-events-none" />
        
        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none text-amber-400">
          <ArrowTrendingUpIcon className="w-48 h-48" />
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-8">
            <span className="indicator-dot bg-amber-500" />
            <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest">{language === "ar" ? "نمذجة النمو" : "Growth Modeling"}</p>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-semibold tracking-[-0.03em] mb-4 text-zinc-100">
            {language === "ar" ? "محاكي الفائدة المركبة" : "Exponential Growth"}
          </h2>
          <p className="text-zinc-400 max-w-2xl text-lg leading-relaxed font-medium">
            {language === "ar" 
              ? "استشرف مستقبلك المالي من خلال قوة الفائدة المركبة" 
              : "Visualize the long-term impact of compounding and recurring investments."}
          </p>
        </div>
      </motion.div>

      {/* Input Section - 4 Columns */}
      <div className="col-span-12 lg:col-span-4 space-y-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="card-premium p-8"
        >
          <h3 className="text-zinc-100 font-semibold tracking-tight mb-8">
            {language === "ar" ? "المعاملات" : "Parameters"}
          </h3>

          <div className="space-y-6">
            <div>
              <label className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest block mb-3 px-1">{language === "ar" ? "رأس المال" : "Starting Principal"}</label>
              <input 
                type="number" 
                value={input.principal || ""} 
                onChange={(e) => onChange("principal", e.target.value)} 
                placeholder="0"
                className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:border-white/20 transition-colors" 
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest block mb-3 px-1">{language === "ar" ? "عائد سنوي %" : "APY %"}</label>
                <input 
                  type="number" 
                  step="0.1" 
                  value={input.annualRate || ""} 
                  onChange={(e) => onChange("annualRate", e.target.value)} 
                  placeholder="0"
                  className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:border-white/20 transition-colors" 
                />
              </div>
              <div>
                <label className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest block mb-3 px-1">{language === "ar" ? "الأعوام" : "Years"}</label>
                <input 
                  type="number" 
                  value={input.years || ""} 
                  onChange={(e) => onChange("years", e.target.value)} 
                  placeholder="0"
                  className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:border-white/20 transition-colors" 
                />
              </div>
            </div>

            <div>
              <label className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest block mb-3 px-1">{language === "ar" ? "إيداع شهري" : "Monthly Contribution"}</label>
              <input 
                type="number" 
                value={input.monthlyContribution || ""} 
                onChange={(e) => onChange("monthlyContribution", e.target.value)} 
                placeholder="0"
                className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:border-white/20 transition-colors" 
              />
            </div>
          </div>
        </motion.div>
        
        {/* Comparison card */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.1 }}
          className="card-premium p-8 bg-amber-500/5"
        >
           <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-widest mb-4">{language === "ar" ? "مقارنة الخط الأساسي" : "Baseline Comparison"}</p>
           <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest mb-1 opacity-60">{language === "ar" ? "بدون مساهمات إضافية" : "Without Contributions"}</p>
           <p className="text-xl font-semibold text-zinc-300 tracking-tight">{egp(projection.futureValueNoContribution)}</p>
        </motion.div>
      </div>

      {/* Results Section - 8 Columns */}
      <div className="col-span-12 lg:col-span-8 space-y-8">
        {/* Big Final Result */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="card-premium p-8 md:p-12 border-amber-500/10 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(251,191,36,0.03),rgba(255,255,255,0))] pointer-events-none" />
          <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest mb-4">{language === "ar" ? "قيمة المحفظة المتوقعة" : "Projected Portfolio Value"}</p>
          <h2 className="text-6xl md:text-7xl font-semibold tracking-[-0.03em] text-white">
            {egp(projection.finalValue)}
          </h2>
          <div className="mt-8 pt-8 border-t border-white/5 grid grid-cols-2 gap-8">
            <div>
              <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest mb-2">{language === "ar" ? "إجمالي المساهمات" : "Total Contributions"}</p>
              <p className="text-2xl font-semibold text-zinc-100 tracking-tight">{egp(projection.totalContribution)}</p>
            </div>
            <div>
              <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest mb-2">{language === "ar" ? "الفائدة المكتسبة" : "Interest Earned"}</p>
              <p className="text-2xl font-semibold text-emerald-400 tracking-tight">{egp(projection.totalInterest)}</p>
            </div>
          </div>
        </motion.div>

        {/* Detailed Schedule Table */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="card-premium overflow-hidden"
        >
          <div className="px-8 py-6 border-b border-white/5">
            <h3 className="text-zinc-100 font-semibold tracking-tight">{language === "ar" ? "جدول التراكم" : "Accumulation Schedule"}</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="py-4 px-8 text-zinc-400 font-bold text-[10px] uppercase tracking-widest">{language === "ar" ? "السنة" : "Year"}</th>
                  <th className="py-4 px-8 text-zinc-400 font-bold text-[10px] uppercase tracking-widest text-right">{language === "ar" ? "الإيداعات" : "Deposits"}</th>
                  <th className="py-4 px-8 text-zinc-400 font-bold text-[10px] uppercase tracking-widest text-right">{language === "ar" ? "الفائدة" : "Interest"}</th>
                  <th className="py-4 px-8 text-zinc-400 font-bold text-[10px] uppercase tracking-widest text-right">{language === "ar" ? "الرصيد" : "Balance"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {projection.schedule.map((row) => (
                  <tr key={row.year} className="group hover:bg-white/1 transition-colors">
                    <td className="py-4 px-8 text-zinc-100 font-medium">{row.year}</td>
                    <td className="py-4 px-8 text-right text-zinc-400 font-medium tracking-tight">{egp(row.contribution)}</td>
                    <td className="py-4 px-8 text-right text-emerald-400 font-medium tracking-tight">+{egp(row.interest)}</td>
                    <td className="py-4 px-8 text-right text-zinc-100 font-semibold tracking-tight">{egp(row.endBalance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

