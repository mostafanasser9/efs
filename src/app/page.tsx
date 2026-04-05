"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/shared/context/LanguageContext";
import { Sidebar } from "@/shared/components/Sidebar";
import { Header } from "@/shared/components/Header";
import { SystemFooter } from "@/shared/components/SystemFooter";
import { CommandMenu } from "@/shared/components/CommandMenu";
import { MarketDataDisplay } from "@/features/dashboard/components/MarketDataDisplay";
import { CurrencyRatesBoard } from "@/features/exchange/components/CurrencyRatesBoard";
import { WealthCalculator } from "@/features/calculators/components/WealthCalculator";
import { GoldSilverCalculator } from "@/features/calculators/components/GoldSilverCalculator";
import { ZakatCalculator } from "@/features/calculators/components/ZakatCalculator";
import { CompoundInterestBeta } from "@/features/calculators/components/CompoundInterestBeta";

type Tab = "overview" | "rates" | "wealth" | "metals" | "zakat" | "savings";

const springTransition = {
  type: "spring" as const,
  stiffness: 300,
  damping: 30,
};

const pageVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: springTransition },
  exit: { opacity: 0, x: -20, transition: { duration: 0.2 } }
};

export default function Home() {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate refresh for UI feedback since APIs are removed
    await new Promise(resolve => setTimeout(resolve, 800));
    setIsRefreshing(false);
  };

  // Listen for global tab changes from components
  useEffect(() => {
    const handleTabChange = (e: any) => setActiveTab(e.detail);
    window.addEventListener('changeTab', handleTabChange);
    return () => window.removeEventListener('changeTab', handleTabChange);
  }, []);

  // Set RTL direction on document root
  useEffect(() => {
    const htmlElement = document.documentElement;
    if (language === "ar") {
      htmlElement.setAttribute("dir", "rtl");
      htmlElement.setAttribute("lang", "ar");
    } else {
      htmlElement.setAttribute("dir", "ltr");
      htmlElement.setAttribute("lang", "en");
    }
  }, [language]);

  return (
    <>
      {/* Command Palette */}
      <CommandMenu onTabChange={(tab) => setActiveTab(tab as Tab)} />

      {/* Sidebar */}
      <Sidebar 
        activeTab={activeTab} 
        onTabChange={(tab) => setActiveTab(tab as Tab)}
        onRefresh={handleRefresh}
        isRefreshing={isRefreshing}
      />

      {/* Main Content Area - Flexible with Sidebar */}
      <div className="flex-1 flex flex-col h-full bg-zinc-950 w-full overflow-y-auto overflow-x-hidden">
        <Header activeTab={activeTab} />
        
        {/* Simplified Intro Header - Redesigned to integrate with Header */}
        <div className="px-8 lg:px-12 py-4 mt-20 lg:mt-0">
          <div className="max-w-7xl mx-auto w-full px-4 md:px-0">
            <div className="flex items-center gap-2 lg:hidden mb-4">
              {/* BRAND LOCKUP REMOVED - NOW IN STICKY TOP BAR */}
            </div>
            <div className="flex items-center gap-2">
              <span className="indicator-dot indicator-success animate-pulse shrink-0" />
              <p className="text-zinc-500 font-bold text-[10px] uppercase tracking-widest break-all">
                {language === "ar" ? "محدث بالكامل" : "Live • Synchronized Feed"}
              </p>
            </div>
          </div>
        </div>

        {/* 12-Column Layout Container */}
        <main className="flex-1 w-full container-premium">
          <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 w-full grid grid-cols-12 gap-4 md:gap-8">
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeTab}
                className="col-span-12 w-full overflow-x-hidden"
                variants={pageVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                {activeTab === "overview" && <MarketDataDisplay />}
                {activeTab === "rates" && <CurrencyRatesBoard />}
                {activeTab === "wealth" && <WealthCalculator />}
                {activeTab === "metals" && <GoldSilverCalculator />}
                {activeTab === "zakat" && <ZakatCalculator />}
                {activeTab === "savings" && <CompoundInterestBeta />}
              </motion.div>
            </AnimatePresence>
            
            <div className="col-span-12">
              <SystemFooter />
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
