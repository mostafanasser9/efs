"use client";

import {
  ArrowTrendingUpIcon,
  CurrencyDollarIcon,
  ChartPieIcon,
  BookOpenIcon,
  GiftIcon,
  Bars3Icon,
  XMarkIcon,
  GlobeAltIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/solid";
import { useLanguage } from "@/shared/context/LanguageContext";
import Link from "next/link";
import { useState, useEffect } from "react";
import { getCurrentUser } from "@/shared/lib/authService";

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
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const isRtl = language === "ar";

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const user = await getCurrentUser();
        setIsAuthenticated(!!user);
      } catch (error) {
        setIsAuthenticated(false);
      }
    };
    checkAuth();
  }, []);

  const navItems = [
    {
      id: "overview" as Tab,
      label: language === "ar" ? "لوحة التحكم" : "Dashboard",
      icon: ArrowTrendingUpIcon,
      description: language === "ar" ? "نظرة شاملة" : "Market Overview",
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
      {/* Mobile Menu Toggle - Integrated into Sidebar flow, not floating */}
      {!isOpen && (
        <div className="fixed top-0 inset-x-0 h-16 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/50 z-50 lg:hidden flex items-center px-4">
          <button
            onClick={() => setIsOpen(true)}
            className="p-2 rounded-lg bg-zinc-800/50 border border-zinc-700/50 text-zinc-400 hover:text-zinc-100 transition-all duration-200"
          >
            <Bars3Icon className="w-5 h-5" />
          </button>
          <div className="ms-4 flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center">
              <ArrowTrendingUpIcon className="w-5 h-5 text-zinc-950" />
            </div>
            <h1 className="text-base font-bold tracking-tight text-zinc-100">WealthGuard</h1>
          </div>
        </div>
      )}

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar - Ink & Glass Evolution */}
      <aside
        className={`fixed inset-y-0 inset-s-0 glass-surface h-screen w-[280px] flex flex-col transition-transform duration-300 lg:sticky lg:top-0 lg:translate-x-0 z-[60] border-e border-zinc-800/50 ${
          isOpen ? "translate-x-0" : (isRtl ? "translate-x-full" : "-translate-x-full")
        }`}
      >
        <div className="flex flex-col h-full overflow-y-auto relative scrollbar-hide">
          {/* Internal Close Button for Mobile Sidebar */}
          <button 
            onClick={() => setIsOpen(false)}
            className="lg:hidden absolute top-4 inset-e-4 p-2 rounded-lg bg-white/5 border border-white/10 text-zinc-400 hover:text-zinc-100"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>

          {/* Logo Section - Double Whitespace (p-8) */}
        <div className="p-8 pb-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-zinc-100 flex items-center justify-center shadow-premium">
              <ArrowTrendingUpIcon className="w-6 h-6 text-zinc-950" />
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-[-0.03em] text-zinc-100">WealthGuard</h1>
            </div>
          </div>
        </div>

        {/* Navigation - 12-Column Alignment Feel */}
        <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto scrollbar-hide">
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
        <div className="px-8 pb-8 space-y-4">
          {/* Mobile-only User Actions (show only if authenticated) */}
          {isAuthenticated && (
            <div className="lg:hidden space-y-3 pb-2 pt-4 border-t border-white/5">
              <Link
                href="/profile"
                onClick={() => setIsOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-zinc-800/50 border border-zinc-700/50 text-zinc-300 text-xs font-bold uppercase tracking-widest hover:bg-zinc-800 transition-all"
              >
                <Cog6ToothIcon className="w-4 h-4" />
                {language === "ar" ? "الإعدادات" : "Settings"}
              </Link>
            </div>
          )}

          {/* Mobile-only User Actions (show only if NOT authenticated) */}
          {!isAuthenticated && (
            <div className="lg:hidden space-y-3 pb-2 pt-4">
              <Link
                href="/auth/signup"
                onClick={() => setIsOpen(false)}
                className="w-full inline-flex items-center justify-center py-3.5 rounded-xl bg-zinc-100 text-zinc-950 text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-all shadow-premium"
              >
                {language === "ar" ? "تسجيل جديد" : "Sign Up"}
              </Link>
              <Link
                href="/auth/login"
                onClick={() => setIsOpen(false)}
                className="w-full inline-flex items-center justify-center py-3.5 rounded-xl border border-white/10 text-zinc-300 text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-all"
              >
                {language === "ar" ? "تسجيل دخول" : "Log In"}
              </Link>
            </div>
          )}

          {/* Language Switch */}
          <button 
            onClick={() => setLanguage(language === "ar" ? "en" : "ar")}
            className="mt-4 w-full lg:hidden py-3.5 rounded-xl border border-white/5 hover:border-white/10 text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-zinc-100 transition-all flex items-center justify-center gap-2"
          >
            <GlobeAltIcon className="w-4 h-4" />
            {language === "ar" ? "Switch to English" : "اللغة العربية"}
          </button>
        </div>
        </div>
      </aside>
    </>
  );
}
