"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import type { Language } from "@/shared/utils/i18n";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("wealthguard-lang");
        return (saved as Language) || "en";
      } catch (e) {
        console.error("Local storage access failed:", e);
        return "en";
      }
    }
    return "en";
  });

  useEffect(() => {
    try {
      localStorage.setItem("wealthguard-lang", language);
    } catch (e) {
      console.warn("Could not save language preference:", e);
    }
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "ar" ? "en" : "ar"));
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
