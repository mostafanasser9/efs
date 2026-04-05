"use client";

import { useEffect, useState } from "react";
import { GlobeAltIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { useLanguage } from "@/shared/context/LanguageContext";
import { usePathname } from "next/navigation";
import { getCurrentUser } from "@/shared/lib/authService";
import { UserDropdown } from "./UserDropdown";
import Link from "next/link";

interface HeaderProps {
  activeTab?: string;
}

export function Header({ activeTab }: HeaderProps) {
  const { language, setLanguage } = useLanguage();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const user = await getCurrentUser();
        setIsAuthenticated(!!user);
      } catch (error) {
        console.debug("Auth check failed:", error);
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();

    // Add event listener for custom auth change event
    const handleAuthChange = () => {
      checkAuth();
    };
    window.addEventListener('authChange', handleAuthChange);
    return () => window.removeEventListener('authChange', handleAuthChange);
  }, []);
  
  const getTabTitle = () => {
    // Handle settings pages
    if (pathname?.includes("/profile")) {
      return language === "ar" ? "الإعدادات" : "Settings";
    }

    // Handle dashboard tabs
    switch (activeTab) {
      case "overview": return language === "ar" ? "لوحة التحكم" : "Dashboard";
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
        
        {/* Leading Edge: Empty - removed breadcrumbs */}
        <div></div>

        {/* Trailing Edge: Utility Cluster */}
        <div className="flex items-center gap-3">
          
          {/* Language Toggle */}
          <button
            onClick={() => setLanguage(language === "ar" ? "en" : "ar")}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider text-zinc-400 hover:text-zinc-100 hover:bg-white/5 transition-all"
          >
            <GlobeAltIcon className="w-4 h-4" />
            <span>{language === "en" ? "EN" : "AR"}</span>
          </button>
          
          {/* Divider */}
          <div className="w-px h-4 bg-zinc-800 mx-1" />

          {/* Auth Section */}
          {!isLoading && (
            <>
              {isAuthenticated ? (
                <UserDropdown />
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    href="/auth/login"
                    className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-zinc-100 px-3 py-1.5 transition-all"
                  >
                    {language === "ar" ? "دخول" : "Log In"}
                  </Link>
                  <Link
                    href="/auth/signup"
                    className="text-xs font-bold uppercase tracking-widest bg-zinc-100 text-zinc-950 hover:bg-zinc-200 px-4 py-1.5 rounded-lg transition-all shadow-sm"
                  >
                    {language === "ar" ? "تسجيل" : "Sign Up"}
                  </Link>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </header>
  );
}
