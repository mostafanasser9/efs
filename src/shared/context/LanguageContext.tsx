"use client";

import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from "react";
import type { Language } from "@/shared/utils/i18n";
import { getCurrentUser, updateLanguagePreference } from "@/shared/lib/authService";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  isLoading: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  // Initialize and sync language on mount
  useEffect(() => {
    const initializeLanguage = async () => {
      try {
        setIsLoading(true);

        // Check if user is authenticated
        const currentUser = await getCurrentUser();
        setUser(currentUser);

        if (currentUser) {
          // Try to fetch from Supabase
          try {
            const { getProfile } = await import("@/shared/lib/authService");
            const profile = await getProfile(currentUser.id);
            if (profile?.preferred_language) {
              setLanguageState(profile.preferred_language as Language);
              return;
            }
          } catch (error) {
            console.debug("Failed to fetch language from Supabase:", error);
            // Fall back to localStorage - this is normal
          }
        }

        // Fall back to localStorage for unauthenticated users or if Supabase fetch fails
        if (typeof window !== "undefined") {
          const saved = localStorage.getItem("wealthguard-lang");
          setLanguageState((saved as Language) || "en");
        }
      } catch (error) {
        console.debug("Error initializing language (using default):", error);
        setLanguageState("en");
      } finally {
        setIsLoading(false);
      }
    };

    initializeLanguage();
  }, []);

  // Save language preference (localStorage for unauthenticated, Supabase for authenticated)
  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);

    // Always save to localStorage as fallback
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("wealthguard-lang", lang);
      } catch (e) {
        console.warn("Could not save language to localStorage:", e);
      }
    }

    // If user is authenticated, sync with Supabase (don't await to prevent UI blocking)
    if (user) {
      updateLanguagePreference(lang).catch(error => {
        console.error("Failed to save language preference to Supabase:", error);
        // Language is already saved to localStorage, so we can continue
      });
    }
  }, [user]);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === "ar" ? "en" : "ar");
  }, [language, setLanguage]);

  // Memoize context value to prevent unnecessary re-renders
  const value = useMemo(() => ({
    language,
    setLanguage,
    toggleLanguage,
    isLoading
  }), [language, setLanguage, toggleLanguage, isLoading]);

  return (
    <LanguageContext.Provider value={value}>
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
