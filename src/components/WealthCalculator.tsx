"use client";

import { useState, useMemo } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useTranslation } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

interface WealthData {
  cash_egp: number;
  cash_usd: number;
  gold_grams_24k: number;
  total_egp: number;
  total_usd: number;
  history: Array<{ year: number; path1: number; path2: number; path3: number }>;
}

export function WealthCalculator({ exchangeRate = 51 }: { exchangeRate?: number }) {
  const { language } = useLanguage();
  const t = useTranslation(language);

  const [inputs, setInputs] = useState({
    cash_egp: 100000,
    cash_usd: 0,
    gold_grams: 50,
  });

  const calculations = useMemo(() => {
    const goldValue = inputs.gold_grams * (8370 / exchangeRate); // Using 24k gold price
    const cashUsdValue = inputs.cash_usd * exchangeRate;
    const totalEgp = inputs.cash_egp + goldValue + cashUsdValue;
    const totalUsd = totalEgp / exchangeRate;

    // Simulate 3 paths (2022-2026)
    const history = [];
    const startYear = 2022;
    const startValue = totalEgp;

    for (let year = startYear; year <= 2026; year++) {
      const yearsElapsed = year - startYear;
      // Path 1: Keep cash (loses value due to inflation ~15% annually)
      const path1 = startValue * Math.pow(0.85, yearsElapsed);
      // Path 2: Hold USD (gains from EGP depreciation ~6% annually)
      const path2 = startValue * Math.pow(1.06, yearsElapsed);
      // Path 3: Hold gold (stable + appreciation ~8% annually)
      const path3 = startValue * Math.pow(1.08, yearsElapsed);

      history.push({
        year,
        path1: Math.round(path1),
        path2: Math.round(path2),
        path3: Math.round(path3),
      });
    }

    return { totalEgp, totalUsd, history };
  }, [inputs, exchangeRate]);

  const handleInputChange = (
    field: keyof typeof inputs,
    value: string
  ) => {
    setInputs((prev) => ({
      ...prev,
      [field]: parseFloat(value) || 0,
    }));
  };

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <div className="border border-gray-200 rounded-lg p-6 bg-white">
        <h3 className="text-sm font-semibold text-gray-600 mb-4">
          {language === "ar" ? "احسب ثروتك الحقيقية" : "Calculate Your Real Wealth"}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {/* Cash EGP Input */}
          <div>
            <label className="block text-xs text-gray-600 mb-2">
              {language === "ar" ? "نقد بالجنيه" : "Cash (EGP)"}
            </label>
            <input
              type="number"
              value={inputs.cash_egp}
              onChange={(e) => handleInputChange("cash_egp", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>

          {/* Cash USD Input */}
          <div>
            <label className="block text-xs text-gray-600 mb-2">
              {language === "ar" ? "نقد بالدولار" : "Cash (USD)"}
            </label>
            <input
              type="number"
              value={inputs.cash_usd}
              onChange={(e) => handleInputChange("cash_usd", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>

          {/* Gold Input */}
          <div>
            <label className="block text-xs text-gray-600 mb-2">
              {language === "ar" ? "ذهب 24 قيراط (غرام)" : "Gold 24K (grams)"}
            </label>
            <input
              type="number"
              value={inputs.gold_grams}
              onChange={(e) => handleInputChange("gold_grams", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="border border-gray-200 rounded-lg p-6 bg-white">
          <div className="text-xs text-gray-600 mb-2">
            {language === "ar" ? "إجمالي الثروة (جنيه)" : "Total Wealth (EGP)"}
          </div>
          <div className="text-3xl font-bold text-gray-900">
            ₪{calculations.totalEgp.toLocaleString()}
          </div>
        </div>
        <div className="border border-gray-200 rounded-lg p-6 bg-white">
          <div className="text-xs text-gray-600 mb-2">
            {language === "ar" ? "إجمالي الثروة (دولار)" : "Total Wealth (USD)"}
          </div>
          <div className="text-3xl font-bold text-gray-900">
            ${calculations.totalUsd.toLocaleString("en-US", {
              maximumFractionDigits: 0,
            })}
          </div>
        </div>
      </div>

      {/* 2022-2026 Simulation Table */}
      <div className="border border-gray-200 rounded-lg p-6 bg-white">
        <h4 className="text-sm font-semibold text-gray-600 mb-4">
          {language === "ar"
            ? "محاكاة 3 الطرق (2022-2026)"
            : "3-Path Simulation (2022-2026)"}
        </h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 text-gray-600 font-semibold">
                  {language === "ar" ? "السنة" : "Year"}
                </th>
                <th className="text-right py-2 text-gray-600 font-semibold px-4">
                  {language === "ar" ? "احتفظ بالنقد" : "Keep Cash"}
                </th>
                <th className="text-right py-2 text-gray-600 font-semibold px-4">
                  {language === "ar" ? "احتفظ بالدولار" : "Hold USD"}
                </th>
                <th className="text-right py-2 text-gray-600 font-semibold px-4">
                  {language === "ar" ? "احتفظ بالذهب" : "Hold Gold"}
                </th>
              </tr>
            </thead>
            <tbody>
              {calculations.history.map((row) => (
                <tr key={row.year} className="border-b border-gray-100">
                  <td className="py-2 text-gray-900 font-medium">
                    {row.year}
                  </td>
                  <td className="text-right py-2 text-gray-600 px-4">
                    ₪{row.path1.toLocaleString()}
                  </td>
                  <td className="text-right py-2 text-gray-600 px-4">
                    ₪{row.path2.toLocaleString()}
                  </td>
                  <td className="text-right py-2 text-gray-600 px-4">
                    ₪{row.path3.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
