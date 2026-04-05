"use client";

import {
  ArrowTrendingUpIcon,
  GlobeAltIcon,
  CurrencyDollarIcon,
  ChartPieIcon,
  BookOpenIcon,
  GiftIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/solid";
import { useLanguage } from "@/shared/context/LanguageContext";
import { useState } from "react";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onRefresh?: () => void;
  isRefreshing?: boolean;
}

type Tab = "overview" | "rates" | "wealth" | "metals" | "zakat" | "savings";

export function Sidebar({ activeTab, onTabChange, onRefresh, isRefreshing }: SidebarProps) {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const isRtl = language === "ar";

  const navItems = [
    {
      id: "overview" as Tab,
      label: language === "ar" ? "نظرة عامة" : "Overview",
      icon: ArrowTrendingUpIcon,
      description: language === "ar" ? "أسعار السوق" : "Market Data",
    },
    {
      id: "rates" as Tab,
      label: language === "ar" ? "العملات" : "Currencies",
      icon: GlobeAltIcon,
      description: language === "ar" ? "أسعار البنوك" : "Bank Rates",
    },
    {
      id: "wealth" as Tab,
      label: language === "ar" ? "الثروة" : "Wealth",
      icon: ChartPieIcon,
      description: language === "ar" ? "التوقعات" : "Projections",
    },
    {
      id: "metals" as Tab,
      label: language === "ar" ? "المعادن" : "Metals",
      icon: CurrencyDollarIcon,
      description: language === "ar" ? "الذهب والفضة" : "Gold & Silver",
    },
    {
      id: "zakat" as Tab,
      label: language === "ar" ? "الزكاة" : "Zakat",
      icon: GiftIcon,
      description: language === "ar" ? "الحساب" : "Calculate",
    },
    {
      id: "savings" as Tab,
      label: language === "ar" ? "الادخار" : "Savings",
      icon: BookOpenIcon,
      description: language === "ar" ? "الفائدة" : "Interest",
    },
  ];

  return (
    <>
      {/* Mobile Menu Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 inset-s-4 z-50 lg:hidden p-2 rounded-lg bg-zinc-800/50 border border-zinc-700/50 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-700/70 transition-all duration-200"
      >
        {isOpen ? <XMarkIcon className="w-5 h-5" /> : <Bars3Icon className="w-5 h-5" />}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar - Ink & Glass Evolution */}
      <aside
        className={`fixed inset-y-0 ${isRtl ? "right-0" : "left-0"} glass-surface h-screen w-72 flex flex-col transition-transform duration-300 lg:static lg:translate-x-0 z-40 ${
          isOpen ? "translate-x-0" : (isRtl ? "translate-x-full" : "-translate-x-full")
        }`}
      >
        {/* Logo Section - Double Whitespace (p-8) */}
        <div className="p-8 pb-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center shadow-premium">
              <ArrowTrendingUpIcon className="w-6 h-6 text-zinc-950" />
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-[-0.03em] text-zinc-100">WealthGuard</h1>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="indicator-dot indicator-success animate-pulse" />
                <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest leading-none">Enterprise</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation - 12-Column Alignment Feel */}
        <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id);
                  setIsOpen(false);
                }}
                className={`w-full group flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 border ${
                  isActive
                    ? "bg-white/5 border-white/10 shadow-premium"
                    : "border-transparent hover:bg-white/3"
                }`}
              >
                <div className={`p-2 rounded-lg transition-colors shadow-sm ${
                  isActive ? "bg-zinc-100 text-zinc-950" : "bg-zinc-900 text-zinc-500 group-hover:text-zinc-300"
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-left rtl:text-right">
                  <p className={`text-sm font-semibold tracking-[-0.01em] ${
                    isActive ? "text-zinc-100" : "text-zinc-400 group-hover:text-zinc-200"
                  }`}>
                    {item.label}
                  </p>
                  <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider mt-0.5 opacity-60">
                    {item.description}
                  </p>
                </div>
                {isActive && (
                  <div className="ms-auto w-1.5 h-1.5 rounded-full bg-zinc-100 shadow-[0_0_8px_rgba(255,255,255,0.5)]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer Actions */}
        <div className="p-8 space-y-3 border-t border-white/5">
          <button
            onClick={onRefresh}
            disabled={isRefreshing}
            className="w-full py-3 rounded-xl border border-white/5 hover:border-white/10 text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-zinc-100 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
          >
            <ArrowTrendingUpIcon className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`} />
            {language === "ar" ? "تحديث البيانات" : "Sync Data"}
          </button>
          <button 
            onClick={() => setLanguage(language === "ar" ? "en" : "ar")}
            className="w-full py-3 rounded-xl border border-white/5 hover:border-white/10 text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-zinc-100 transition-all"
          >
            {language === "ar" ? "Switch to English" : "اللغة العربية"}
          </button>
        </div>
      </aside>
    </>
  );
}
