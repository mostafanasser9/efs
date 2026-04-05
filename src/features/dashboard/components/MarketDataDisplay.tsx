"use client";

import { useEffect, useState } from "react";
import { 
  ArrowUpRight, 
  TrendingUp, 
  Zap,
  Activity,
  BarChart3,
  Scale
} from "lucide-react";
import { useLanguage } from "@/shared/context/LanguageContext";
import { motion } from "framer-motion";
import { Sparkline } from "@/shared/components/ui/Sparkline";
import { Badge } from "@/shared/components/ui/badge";

export function MarketDataDisplay() {
  const { language } = useLanguage();
  const locale = "en-US"; // Always use en-US for number formatting
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const formatNumber = (value: number, digits = 2) =>
    value.toLocaleString(locale, {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });

  // Sample data for hydration safety
  const usdRate = 54.35;
  const metrics = [
    { label: language === "ar" ? "التقلب" : "Volatility", value: "Low", color: "text-emerald-400" },
    { label: language === "ar" ? "السيولة" : "Liquidity", value: "High", color: "text-blue-400" },
    { label: language === "ar" ? "الفارق" : "Spread", value: "0.02%", color: "text-zinc-400" },
  ];

  if (!isMounted) return <div className="h-[600px] w-full bg-zinc-950/20 animate-pulse rounded-3xl" />;

  return (
    <div className="grid grid-cols-12 gap-6 w-full auto-rows-min">
      
      {/* Primary Tile (Span 8): USD/EGP Core */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="col-span-12 lg:col-span-8 bg-zinc-900/40 border border-white/[0.03] backdrop-blur-sm rounded-3xl p-8 relative overflow-hidden group min-h-[420px] flex flex-col justify-between"
      >
        <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity pointer-events-none">
          <TrendingUp className="w-64 h-64 text-zinc-100" />
        </div>

        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </div>
            <p className="text-zinc-500 font-bold text-[10px] uppercase tracking-[0.2em]">
              {language === "ar" ? "مؤشر السوق المباشر" : "Live Market Index"}
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest leading-none">USD / EGP</p>
            <div className="flex items-baseline gap-4">
              <h2 className="text-7xl md:text-8xl font-semibold tracking-tighter text-white">
                {formatNumber(usdRate, 2)}
              </h2>
              <div className="flex items-center gap-1 text-emerald-400 font-bold text-sm bg-emerald-400/10 px-2 py-1 rounded-lg">
                <ArrowUpRight className="w-4 h-4" />
                <span>+0.12%</span>
              </div>
            </div>
            <p className="text-zinc-500 text-sm font-medium italic">
              {language === "ar" ? "السعر الرسمي للبنك المركزي" : "Official Central Bank Rate"}
            </p>
          </div>
        </div>

        <div className="mt-12">
          <div className="h-24 w-full">
            <Sparkline color="#a1a1aa" data={[54.1, 54.2, 54.15, 54.3, 54.32, 54.35, 54.34, 54.38, 54.35]} />
          </div>
          <div className="flex items-center justify-between mt-6 pt-6 border-t border-white/[0.03]">
            <div className="flex gap-8">
              <div>
                <p className="text-zinc-500 font-bold text-[10px] uppercase tracking-widest mb-1">{language === "ar" ? "العكس" : "Inverse"}</p>
                <p className="text-xl font-semibold text-zinc-100">${formatNumber(1/usdRate, 4)}</p>
              </div>
              <div>
                <p className="text-zinc-500 font-bold text-[10px] uppercase tracking-widest mb-1">{language === "ar" ? "الجلسة" : "Session"}</p>
                <div className="flex items-center gap-2">
                  <p className="text-xl font-semibold text-zinc-100">48.95</p>
                  <span className="text-[10px] bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded font-bold">EGP</span>
                </div>
              </div>
            </div>
            <div className="hidden sm:block text-right">
              <p className="text-zinc-500 font-bold text-[10px] uppercase tracking-widest mb-1">{language === "ar" ? "المصدر" : "Source"}</p>
              <p className="text-sm font-medium text-zinc-300">CBE Reuters Feed</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Secondary Tile (Span 4): Market Health / Activity */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="col-span-12 lg:col-span-4 flex flex-col gap-6"
      >
        <div className="flex-1 bg-zinc-900/40 border border-white/[0.03] backdrop-blur-sm rounded-3xl p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-zinc-100 font-semibold tracking-tight">
                {language === "ar" ? "صحة السوق" : "Market Health"}
              </h3>
              <Activity className="w-4 h-4 text-zinc-500" />
            </div>
            <div className="space-y-6">
              {metrics.map((m, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-zinc-500 font-bold text-[10px] uppercase tracking-widest">{m.label}</span>
                  <span className={`text-[10px] font-bold uppercase tracking-widest ${m.color} bg-white/[0.02] px-2 py-1 rounded-md border border-white/[0.03]`}>
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 p-6 rounded-2xl bg-zinc-950/50 border border-white/[0.03]">
             <div className="flex items-center gap-2 mb-4">
               <Scale className="w-4 h-4 text-emerald-400" />
               <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">{language === "ar" ? "مؤشر الشراء" : "Buy Sentiment"}</span>
             </div>
             <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
               <motion.div 
                 initial={{ width: 0 }}
                 animate={{ width: '65%' }}
                 transition={{ duration: 1, delay: 0.5 }}
                 className="h-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.3)]"
               />
             </div>
             <div className="flex justify-between mt-2 text-[10px] text-zinc-500 font-bold">
               <span>Bullish</span>
               <span>Neutral</span>
             </div>
          </div>
        </div>

        <div className="bg-zinc-900/40 border border-white/[0.03] backdrop-blur-sm rounded-3xl p-6 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-zinc-800/50 text-zinc-400">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <p className="text-zinc-500 font-bold text-[10px] uppercase tracking-widest">{language === "ar" ? "إجراء سريع" : "Quick Action"}</p>
            <p className="text-sm font-semibold text-zinc-100">{language === "ar" ? "تحقق من فجوة الذهب" : "Analyze Gold Gap"}</p>
          </div>
          <div className="flex items-center gap-1.5 ms-auto">
            <Badge variant="outline" className="text-[10px] border-emerald-500/20 text-emerald-500 bg-emerald-500/5">
              Live Feed
            </Badge>
          </div>
          <ArrowUpRight className="w-4 h-4 text-zinc-600" />
        </div>
      </motion.div>

      {/* Bottom Row: 3 Equal-width Cards */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6 mt-2"
      >
        {[
          { icon: BarChart3, title: language === "ar" ? "الذهب ٢٤" : "Gold 24K", price: "8,370", trend: "+1.2%", color: "#fbbf24" },
          { icon: Scale, title: language === "ar" ? "الفضة جرام" : "Silver Gram", price: "298", trend: "-0.5%", color: "#a1a1aa" },
          { icon: Zap, title: language === "ar" ? "سعر البنك" : "Bank Avg", price: "54.40", trend: "Stable", color: "#3b82f6" },
        ].map((item, i) => (
          <div key={i} className="bg-zinc-900/40 border border-white/[0.03] backdrop-blur-sm rounded-3xl p-8 group hover:bg-zinc-900/60 transition-colors">
            <div className="flex items-center justify-between mb-6">
              <div className="p-2 rounded-lg bg-zinc-800/50 text-zinc-400 group-hover:text-zinc-200 transition-colors">
                <item.icon className="w-4 h-4" />
              </div>
              <span className={`text-[10px] font-bold ${item.trend.startsWith('+') ? 'text-emerald-400' : item.trend === 'Stable' ? 'text-zinc-500' : 'text-rose-400'}`}>
                {item.trend}
              </span>
            </div>
            <p className="text-zinc-500 font-bold text-[10px] uppercase tracking-[0.15em] mb-1">{item.title}</p>
            <div className="flex items-baseline gap-2 mb-6">
              <h4 className="text-3xl font-semibold text-white tracking-tight">{item.price}</h4>
              <span className="text-xs text-zinc-500 font-medium tracking-tight">EGP</span>
            </div>
            <div className="h-10">
              <Sparkline color={item.color} height={30} data={i === 0 ? [70, 72, 68, 75, 80, 78, 85] : [40, 42, 41, 38, 35, 36, 34]} />
            </div>
          </div>
        ))}
      </motion.div>

    </div>
  );
}
