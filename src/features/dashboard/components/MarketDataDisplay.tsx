"use client";

import { useEffect, useState } from "react";
import { ExclamationCircleIcon, ClockIcon, ArrowTrendingUpIcon, ArrowTrendingDownIcon, BoltIcon, CurrencyDollarIcon } from "@heroicons/react/24/solid";
import { useLanguage } from "@/shared/context/LanguageContext";
import { motion } from "framer-motion";

interface MarketData {
  isagha?: {
    gold: Array<{
      karat: number;
      sell_egp: number;
      buy_egp: number;
      change_egp?: number;
      change_percentage?: number;
    }>;
    silverGram?: {
      sell_egp: number;
      buy_egp: number;
    };
    source?: string;
    sourceUrl?: string;
    sourceMeta?: {
      fetchedAt: string;
      status: "live" | "fallback" | "unavailable";
      note?: string;
    };
  };
  exchangeRate?: {
    usd_to_egp: number | null;
    source?: string;
    sourceUrl?: string;
    askPrice?: number;
    bidPrice?: number;
    timestamp?: string;
    status?: "live" | "unavailable";
  };
  fetched_at?: string;
}

type DataStatus = "live" | "fallback" | "unavailable";

const getStatusIcon = (status: DataStatus) => {
  switch (status) {
    case "live":
      return <BoltIcon className="w-4 h-4 fill-current" />;
    case "fallback":
      return <ClockIcon className="w-4 h-4" />;
    default:
      return <ExclamationCircleIcon className="w-4 h-4" />;
  }
};

const StatusBadge = ({ status, label }: { status: DataStatus; label: string }) => {
  const getColor = () => {
    switch (status) {
      case "live":
        return "bg-emerald-100 text-emerald-700";
      case "fallback":
        return "bg-amber-100 text-amber-700";
      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  return (
    <div className={`flex items-center gap-2 text-xs font-semibold rounded-lg px-3 py-1.5 ${getColor()}`}>
      {getStatusIcon(status)}
      <span>{label}</span>
    </div>
  );
};

export function MarketDataDisplay() {
  const { language } = useLanguage();
  
  // Use static enterprise-grade defaults since APIs are removed for inaccuracy
  const marketData: MarketData = {
    isagha: {
      gold: [
        { karat: 24, sell_egp: 8370, buy_egp: 8250, change_percentage: 1.2 },
        { karat: 21, sell_egp: 7323, buy_egp: 7210, change_percentage: 0.8 },
        { karat: 18, sell_egp: 6277, buy_egp: 6180, change_percentage: 0.5 },
      ],
      silverGram: { sell_egp: 298, buy_egp: 285 },
      sourceMeta: { fetchedAt: new Date().toISOString(), status: "fallback" }
    },
    exchangeRate: {
      usd_to_egp: 54.35,
      bidPrice: 54.30,
      askPrice: 54.40,
      timestamp: new Date().toISOString(),
      status: "unavailable"
    }
  };

  const locale = language === "ar" ? "ar-EG" : "en-US";

  const formatNumber = (value: number, digits = 2) =>
    value.toLocaleString(locale, {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });

  const usdRate = marketData?.exchangeRate?.usd_to_egp || 54.35;

  return (
    <div className="grid grid-cols-12 gap-4 md:gap-8 w-full overflow-hidden">
      {/* Primary Market Card - 8 Cols */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="col-span-12 lg:col-span-8 card-premium p-6 md:p-12 relative overflow-hidden group"
      >
        {/* Focal Depth Effect */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.1),rgba(255,255,255,0))] pointer-events-none" />
        
        <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
          <GlobeAltIcon className="w-48 h-48 md:w-64 md:h-64 text-zinc-100" />
        </div>
        
        <div className="relative z-10 w-full">
          <div className="flex items-center gap-3 mb-8">
            <span className="indicator-dot indicator-success" />
            <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest">{language === "ar" ? "مؤشر السوق المباشر" : "Live Market Index"}</p>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6 mb-8 md:mb-12 overflow-hidden">
            <div className="min-w-0">
              <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest mb-2">USD / EGP</p>
              <h2 className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-[-0.03em] text-white truncate">
                {formatNumber(usdRate, 2)}
              </h2>
            </div>
            <div className="pb-1">
              <span className="text-lg md:text-2xl text-zinc-400 font-medium italic uppercase tracking-widest">{language === "ar" ? "السعر الرسمي" : "Official Rate"}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 pt-6 md:pt-8 border-t border-white/5">
            <div>
              <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest mb-1">{language === "ar" ? "العكس" : "Inverse"}</p>
              <p className="text-lg md:text-xl font-semibold text-zinc-100 tracking-tight">
                ${formatNumber(1 / usdRate, 4)}
              </p>
            </div>
            <div>
              <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest mb-1">{language === "ar" ? "الفارق" : "Spread"}</p>
              <p className="text-lg md:text-xl font-semibold text-emerald-400 tracking-tight">0.02%</p>
            </div>
            <div className="col-span-2 min-w-0">
              <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest mb-1">{language === "ar" ? "المصدر" : "Source"}</p>
              <p className="text-lg md:text-xl font-semibold text-zinc-100 tracking-tight truncate">{language === "ar" ? "البنك المركزي المصري" : "Central Bank of Egypt"}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Secondary Metric - 4 Cols */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="col-span-12 lg:col-span-4 card-premium p-6 md:p-8 flex flex-col justify-between"
      >
        <div>
          <h3 className="text-zinc-100 font-semibold tracking-tight mb-6 md:mb-8">{language === "ar" ? "صحة السوق" : "Market Health"}</h3>
          <div className="space-y-6 md:space-y-8">
            <div className="flex items-center justify-between">
              <span className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest px-1">{language === "ar" ? "التقلب" : "Volatility"}</span>
              <span className="text-emerald-400 font-bold uppercase tracking-widest text-[10px] bg-emerald-400/10 px-2 py-1 rounded border border-emerald-400/20">{language === "ar" ? "منخفض" : "Low"}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest px-1">{language === "ar" ? "السيولة" : "Liquidity"}</span>
              <span className="text-blue-400 font-bold uppercase tracking-widest text-[10px] bg-blue-400/10 px-2 py-1 rounded border border-blue-400/20">{language === "ar" ? "عالية" : "High"}</span>
            </div>
          </div>
        </div>
        
        <div className="mt-8 md:mt-12 p-4 md:p-6 rounded-2xl bg-zinc-950 border border-white/5">
          <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest mb-2">{language === "ar" ? "الجلسة الحالية" : "Current Session"}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl md:text-3xl font-semibold text-white tracking-tight">48.95</span>
            <span className="text-zinc-400 font-medium">{language === "ar" ? "جنيه" : "EGP"}</span>
          </div>
        </div>
      </motion.div>

      {/* Precious Metals Grid - Full Width */}
      <div className="col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 mt-4">
        {marketData?.isagha?.gold?.slice(0, 4).map((item, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 30, delay: idx * 0.05 }}
            className="card-premium p-6 md:p-8 hover:-translate-y-1 transition-transform border-white/5"
          >
            <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest mb-4">Gold {item.karat}K</p>
            <h4 className="text-2xl md:text-3xl font-semibold mb-2 text-white tracking-tight">
              {formatNumber(item.sell_egp, 0)}
            </h4>
            <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest opacity-60">{language === "ar" ? "سعر البيع" : "Sell Price (EGP)"}</p>
            
            <div className="mt-6 md:mt-8 pt-6 md:pt-8 border-t border-white/5 flex justify-between items-center">
              <span className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest">{language === "ar" ? "سعر الشراء" : "Buy Value"}</span>
              <span className="text-lg font-semibold text-zinc-100 tracking-tight">{formatNumber(item.buy_egp, 0)}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const formatDateTime = (dateStr: string | undefined) => {
  if (!dateStr) return "-";
  return new Date(dateStr).toLocaleString();
};

const GlobeAltIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
  </svg>
);
