"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/shared/context/LanguageContext";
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
  hidden: { opacity: 0, x: 10 },
  visible: { opacity: 1, x: 0, transition: springTransition },
  exit: { opacity: 0, x: -10, transition: { duration: 0.1 } }
};

export default function Home() {
  const { language } = useLanguage();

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
      <CommandMenu onTabChange={() => {}} />
      
      {/* Simplified Intro Header */}
      <div className="px-8 lg:px-12 py-4 mt-20 lg:mt-0">
        <div className="max-w-7xl mx-auto w-full px-4 md:px-0">
          <div className="flex items-center gap-2">
            <span className="indicator-dot indicator-success animate-pulse shrink-0" />
            <p className="text-zinc-500 font-bold text-[10px] uppercase tracking-widest break-all">
              {language === "ar" ? "محدث بالكامل" : "Live • Synchronized Feed"}
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 w-full container-premium">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 w-full grid grid-cols-12 gap-4 md:gap-8">
          <div className="col-span-12">
            <SystemFooter />
          </div>
        </div>
      </div>
    </>
  );
}
