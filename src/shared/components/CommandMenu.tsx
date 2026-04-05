"use client";

import React, { useEffect, useState } from "react";
import { Command } from "cmdk";
import { 
  Calculator, 
  Coins, 
  TrendingUp, 
  Settings, 
  Globe, 
  Search,
  LayoutDashboard,
  Gem,
  HandCoins,
  History
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/shared/context/LanguageContext";

interface CommandMenuProps {
  onTabChange: (tab: any) => void;
}

export function CommandMenu({ onTabChange }: CommandMenuProps) {
  const [open, setOpen] = useState(false);
  const { language, setLanguage } = useLanguage();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = (command: () => void) => {
    setOpen(false);
    command();
  };

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Command Menu"
      className="fixed inset-0 z-[100] flex items-start justify-center pt-32 p-4 bg-zinc-950/40 backdrop-blur-sm"
    >
      <div className="w-full max-w-[640px] bg-zinc-950/90 border border-zinc-800 shadow-2xl rounded-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex items-center px-4 border-b border-zinc-800">
          <Search className="w-4 h-4 text-zinc-400 mr-3" />
          <Command.Input
            placeholder={language === "ar" ? "ابحث عن أداة أو إجراء..." : "Search for a tool or action..."}
            className="flex-1 h-14 bg-transparent border-none outline-none text-zinc-100 placeholder:text-zinc-500 text-sm"
          />
          <div className="hidden sm:flex items-center gap-1.5 px-1.5 py-0.5 rounded border border-zinc-800 bg-zinc-900/50 text-[10px] text-zinc-400 font-medium">
            <span className="text-[12px]">ESC</span>
          </div>
        </div>

        <Command.List className="max-h-[300px] overflow-y-auto p-2 outline-none">
          <Command.Empty className="py-6 text-center text-sm text-zinc-500">
            {language === "ar" ? "لم يتم العثور على نتائج." : "No results found."}
          </Command.Empty>

          <Command.Group heading={<span className="px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-zinc-600 block mb-2">{language === "ar" ? "التنقل" : "Navigation"}</span>}>
            <Command.Item
              onSelect={() => runCommand(() => onTabChange("overview"))}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-zinc-400 aria-selected:bg-white/5 aria-selected:text-zinc-100 cursor-pointer transition-colors"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>{language === "ar" ? "نظرة عامة على السوق" : "Market Overview"}</span>
            </Command.Item>
            <Command.Item
              onSelect={() => runCommand(() => onTabChange("wealth"))}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-zinc-400 aria-selected:bg-white/5 aria-selected:text-zinc-100 cursor-pointer transition-colors"
            >
              <TrendingUp className="w-4 h-4" />
              <span>{language === "ar" ? "استراتيجية الثروة" : "Wealth Strategy"}</span>
            </Command.Item>
          </Command.Group>

          <Command.Group heading={<span className="px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-zinc-600 block mt-4 mb-2">{language === "ar" ? "الأدوات" : "Tools"}</span>}>
            <Command.Item
              onSelect={() => runCommand(() => onTabChange("metals"))}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-zinc-400 aria-selected:bg-white/5 aria-selected:text-zinc-100 cursor-pointer transition-colors"
            >
              <Gem className="w-4 h-4" />
              <span>{language === "ar" ? "المعادن (الذهب والفضة)" : "Bullion Data (Gold & Silver)"}</span>
            </Command.Item>
            <Command.Item
              onSelect={() => runCommand(() => onTabChange("zakat"))}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-zinc-400 aria-selected:bg-white/5 aria-selected:text-zinc-100 cursor-pointer transition-colors"
            >
              <HandCoins className="w-4 h-4" />
              <span>{language === "ar" ? "حساب الزكاة" : "Zakat Calculation"}</span>
            </Command.Item>
            <Command.Item
              onSelect={() => runCommand(() => onTabChange("savings"))}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-zinc-400 aria-selected:bg-white/5 aria-selected:text-zinc-100 cursor-pointer transition-colors"
            >
              <Calculator className="w-4 h-4" />
              <span>{language === "ar" ? "الفائدة المركبة" : "Capital Growth (Compound)"}</span>
            </Command.Item>
          </Command.Group>

          <Command.Group heading={<span className="px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-zinc-600 block mt-4 mb-2">{language === "ar" ? "الإعدادات" : "Settings"}</span>}>
            <Command.Item
              onSelect={() => runCommand(() => setLanguage(language === "ar" ? "en" : "ar"))}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-zinc-400 aria-selected:bg-white/5 aria-selected:text-zinc-100 cursor-pointer transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span>{language === "ar" ? "تبديل إلى الإنجليزية" : "Switch Language to Arabic"}</span>
            </Command.Item>
          </Command.Group>
        </Command.List>

        <div className="p-3 border-t border-zinc-800 bg-zinc-900/30 flex items-center justify-between text-[11px] text-zinc-500">
          <div className="flex items-center gap-1.5">
            <span className="px-1.5 py-0.5 rounded border border-zinc-800 bg-zinc-950 font-medium">↵</span>
            <span>{language === "ar" ? "للاختيار" : "to select"}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="px-1.5 py-0.5 rounded border border-zinc-800 bg-zinc-950 font-medium tracking-tighter">↑↓</span>
              <span>{language === "ar" ? "للتنقل" : "to navigate"}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="px-1.5 py-0.5 rounded border border-zinc-800 bg-zinc-950 font-medium">ESC</span>
              <span>{language === "ar" ? "للإغلاق" : "to close"}</span>
            </div>
          </div>
        </div>
      </div>
    </Command.Dialog>
  );
}
