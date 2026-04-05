"use client";

import { useLanguage } from "@/shared/context/LanguageContext";
import { useEffect, useState } from "react";

export function SystemFooter() {
  const { language } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    setMounted(true);
    setCurrentTime(new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }));
  }, []);

  if (!mounted) return null;

  return (
    <footer className="w-full py-8 mt-12 border-t border-zinc-800/50">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 px-4 md:px-0">
        
        {/* Trust & Status Cluster (Leading Edge) */}
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
          <span className="text-xs text-zinc-500 font-medium tracking-tight">
            © 2026 WealthGuard
          </span>
          
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/5 border border-emerald-500/10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] md:text-xs text-emerald-500/90 font-bold uppercase tracking-widest">
              {language === "ar" ? "اتصال السوق المباشر نشط" : "Live Market Connection Active"}
            </span>
          </div>

          <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-[0.15em]">
            {language === "ar" ? "آخر تحديث: " : "Last Sync: "}
            <span className="text-zinc-500">{currentTime}</span>
          </span>
        </div>

        {/* Legal & Support Cluster (Trailing Edge) */}
        <div className="flex items-center gap-6">
          <a href="#" className="text-xs text-zinc-500 hover:text-zinc-100 transition-colors font-medium">
            {language === "ar" ? "الخصوصية" : "Privacy"}
          </a>
          <a href="#" className="text-xs text-zinc-500 hover:text-zinc-100 transition-colors font-medium">
            {language === "ar" ? "الشروط" : "Terms"}
          </a>
          <a href="#" className="text-xs text-zinc-500 hover:text-zinc-100 transition-colors font-medium">
            {language === "ar" ? "الدعم" : "Support"}
          </a>
        </div>
      </div>
    </footer>
  );
}
