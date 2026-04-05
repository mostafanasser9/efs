"use client";

import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from "react";
import { getCurrentUser, updateThemePreference } from "@/shared/lib/authService";

type Theme = "dark" | "light";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  isLoading: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark");
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  // Initialize and sync theme on mount
  useEffect(() => {
    const initializeTheme = async () => {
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
            if (profile?.theme) {
              setThemeState(profile.theme as Theme);
              applyTheme(profile.theme as Theme);
              return;
            }
          } catch (error) {
            console.debug("Failed to fetch theme from Supabase:", error);
            // Fall back to localStorage - this is normal
          }
        }

        // Fall back to localStorage for unauthenticated users or if Supabase fetch fails
        if (typeof window !== "undefined") {
          const saved = localStorage.getItem("wealthguard-theme");
          const savedTheme = (saved as Theme) || "dark";
          setThemeState(savedTheme);
          applyTheme(savedTheme);
        }
      } catch (error) {
        console.debug("Error initializing theme (using default):", error);
        setThemeState("dark");
        applyTheme("dark");
      } finally {
        setIsLoading(false);
      }
    };

    initializeTheme();
  }, []);

  const applyTheme = useCallback((newTheme: Theme) => {
    if (typeof window !== "undefined") {
      const root = document.documentElement;
      if (newTheme === "light") {
        root.classList.remove("dark");
        root.style.colorScheme = "light";
      } else {
        root.classList.add("dark");
        root.style.colorScheme = "dark";
      }
    }
  }, []);

  // Save theme preference (localStorage for unauthenticated, Supabase for authenticated)
  const setTheme = useCallback((newTheme: Theme) => {
    setThemeState(newTheme);
    applyTheme(newTheme);

    // Always save to localStorage as fallback
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("wealthguard-theme", newTheme);
      } catch (e) {
        console.warn("Could not save theme to localStorage:", e);
      }
    }

    // If user is authenticated, sync with Supabase
    if (user) {
      updateThemePreference(newTheme).catch(error => {
        console.error("Failed to save theme preference to Supabase:", error);
        // Theme is already saved to localStorage, so we can continue
      });
    }
  }, [user, applyTheme]);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  // Memoize context value to prevent unnecessary re-renders
  const value = useMemo(() => ({
    theme,
    setTheme,
    toggleTheme,
    isLoading
  }), [theme, setTheme, toggleTheme, isLoading]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
