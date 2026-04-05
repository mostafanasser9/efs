"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "@/shared/components/Sidebar";
import { Header } from "@/shared/components/Header";
import { motion, AnimatePresence } from "framer-motion";
import { MarketDataDisplay } from "@/features/dashboard/components/MarketDataDisplay";
import { CurrencyRatesBoard } from "@/features/exchange/components/CurrencyRatesBoard";
import { WealthCalculator } from "@/features/calculators/components/WealthCalculator";
import { GoldSilverCalculator } from "@/features/calculators/components/GoldSilverCalculator";
import { ZakatCalculator } from "@/features/calculators/components/ZakatCalculator";
import { CompoundInterestBeta } from "@/features/calculators/components/CompoundInterestBeta";

type Tab = "overview" | "rates" | "wealth" | "metals" | "zakat" | "savings";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate refresh for UI feedback
    await new Promise(resolve => setTimeout(resolve, 800));
    setIsRefreshing(false);
  };

  // Listen for global tab changes from components
  useEffect(() => {
    const handleTabChange = (e: any) => setActiveTab(e.detail);
    window.addEventListener('changeTab', handleTabChange);
    return () => window.removeEventListener('changeTab', handleTabChange);
  }, []);

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-[280px_1fr] h-screen w-full transition-all duration-300 ease-in-out">
      <Sidebar 
        activeTab={activeTab} 
        onTabChange={(tab) => setActiveTab(tab as Tab)}
        onRefresh={handleRefresh}
        isRefreshing={isRefreshing}
      />
      <div className="flex flex-col overflow-hidden">
        <Header activeTab={activeTab} />
        <main className="flex-1 overflow-auto bg-zinc-950 w-full p-4 md:p-8 lg:p-12">
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeTab}
              className="w-full h-full max-w-7xl mx-auto"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ 
                type: "spring", 
                stiffness: 400, 
                damping: 35,
                mass: 0.5,
                opacity: { duration: 0.15 }
              }}
            >
              {activeTab === "overview" && <MarketDataDisplay />}
              {activeTab === "rates" && <CurrencyRatesBoard />}
              {activeTab === "wealth" && <WealthCalculator />}
              {activeTab === "metals" && <GoldSilverCalculator />}
              {activeTab === "zakat" && <ZakatCalculator />}
              {activeTab === "savings" && <CompoundInterestBeta />}
              {activeTab !== "overview" && activeTab !== "rates" && activeTab !== "wealth" && activeTab !== "metals" && activeTab !== "zakat" && activeTab !== "savings" && children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
