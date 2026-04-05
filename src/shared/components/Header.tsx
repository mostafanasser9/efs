"use client";

import { 
  GlobeAltIcon, 
  SunIcon, 
  MoonIcon, 
  Cog6ToothIcon, 
  UserCircleIcon,
  ChevronRightIcon,
  ArrowTrendingUpIcon
} from "@heroicons/react/24/outline";
import { useLanguage } from "@/shared/context/LanguageContext";
import { useState } from "react";

interface HeaderProps {
  activeTab: string;
}

export function Header({ activeTab }: HeaderProps) {
  const { language, setLanguage } = useLanguage();
  const [isDark, setIsDark] = useState(true);
  
  const getTabTitle = () => {
    switch (activeTab) {
      case "overview": return language === "ar" ? "مركز القيادة" : "Pulse Control";
      case "rates": return language === "ar" ? "أسعار البنوك" : "Bank Rates";
      case "wealth": return language === "ar" ? "توقعات الثروة" : "Wealth Strategy";
      case "metals": return language === "ar" ? "المعادن الثمينة" : "Bullion Data";
      case "zakat": return language === "ar" ? "حساب الزكاة" : "Purification Hub";
      case "savings": return language === "ar" ? "الفائدة المركبة" : "Capital Growth";
      default: return "";
    }
  };

  return (
    <header className="sticky top-0 z-50 h-16 w-full border-b border-zinc-800/50 bg-zinc-950/50 backdrop-blur-md hidden lg:block">
      <div className="h-full px-8 flex items-center justify-between">
        
        {/* Leading Edge: Breadcrumbs / Identity */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('changeTab', { detail: 'overview' }))}
            className="text-sm font-medium text-zinc-500 hover:text-zinc-100 cursor-pointer transition-colors"
          >
            WealthGuard
          </button>
          <ChevronRightIcon className="w-3 h-3 text-zinc-700 rtl:rotate-180" />
          <span className="text-sm font-semibold text-zinc-100 tracking-tight">
            {getTabTitle()}
          </span>
        </div>

        {/* Trailing Edge: Utility Cluster & User Menu */}
        <div className="flex items-center gap-2">
          
          {/* Utilities */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setLanguage(language === "ar" ? "en" : "ar")}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider text-zinc-400 hover:text-zinc-100 hover:bg-white/5 transition-all"
            >
              <GlobeAltIcon className="w-4 h-4" />
              <span>{language === "en" ? "EN" : "AR"}</span>
            </button>
            
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-white/5 transition-all"
            >
              {isDark ? <MoonIcon className="w-4 h-4" /> : <SunIcon className="w-4 h-4" />}
            </button>
          </div>

          {/* Divider */}
          <div className="w-px h-4 bg-zinc-800 mx-1" />

          {/* Identity / User Menu */}
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-white/5 transition-all">
              <Cog6ToothIcon className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3 ms-2">
              <button className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-zinc-100 px-3 py-1.5 transition-all">
                {language === "ar" ? "دخول" : "Log In"}
              </button>
              <button className="text-xs font-bold uppercase tracking-widest bg-zinc-100 text-zinc-950 hover:bg-zinc-200 px-4 py-1.5 rounded-lg transition-all shadow-sm">
                {language === "ar" ? "تسجيل" : "Sign Up"}
              </button>
              
              <div className="relative group cursor-pointer">
                <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 hover:border-zinc-500 transition-all flex items-center justify-center overflow-hidden">
                  <UserCircleIcon className="w-6 h-6 text-zinc-500" />
                </div>
                {/* Visual Dropdown Indicator */}
                <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 rounded-full bg-zinc-950 border-2 border-zinc-950">
                   <div className="w-full h-full rounded-full bg-emerald-500 animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
