"use client";

import { useState, useEffect } from "react";
import { convertEGP } from "@/lib/calculations";
import type { Language } from "@/lib/i18n";
import { useTranslation } from "@/lib/i18n";

interface RealWorthCalculatorProps {
  language: Language;
  onValuesChange?: (values: {
    cash: number;
    gold: number;
    foreign: number;
  }) => void;
}

export default function RealWorthCalculator({
  language,
  onValuesChange,
}: RealWorthCalculatorProps) {
  const [cashEGP, setCashEGP] = useState<number>(0);
  const [goldGrams, setGoldGrams] = useState<number>(0);
  const [foreignUSD, setForeignUSD] = useState<number>(0);
  const [currencyView, setCurrencyView] = useState<"EGP" | "USD" | "GOLD">(
    "EGP"
  );
  const t = useTranslation(language);

  useEffect(() => {
    onValuesChange?.({ cash: cashEGP, gold: goldGrams, foreign: foreignUSD });
  }, [cashEGP, goldGrams, foreignUSD, onValuesChange]);

  const totalEGPValue =
    cashEGP + foreignUSD * 54 + goldGrams * 65 * 54;
  const totalValue = convertEGP(totalEGPValue);

  const displayValue =
    currencyView === "EGP"
      ? `${totalValue.egp.toLocaleString(language === "ar" ? "ar-EG" : "en-US")} EGP`
      : currencyView === "USD"
        ? `$${totalValue.usd.toLocaleString(language === "en" ? "en-US" : "ar-EG")}`
        : `${totalValue.goldGrams.toFixed(2)} ${language === "ar" ? "جرام ذهب" : "grams"}`;

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-blue-200/30 hover:shadow-3xl transition-all duration-300">
        <h2 className="text-3xl font-black mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
          {language === "ar" ? t.calculator.title : "Calculate Your Real Worth"}
        </h2>
        <p className="text-gray-600 mb-8 font-semibold">
          {language === "ar" ? t.calculator.subtitle : "Know the true value of your assets"}
        </p>

        {/* Input Fields */}
        <div className="space-y-5 mb-8">
          {/* Cash in EGP */}
          <div className="relative">
            <label className="block text-sm font-bold text-gray-700 mb-2">
              {language === "ar" ? t.calculator.cashLabel : "Cash - EGP"}
            </label>
            <div className="relative">
              <input
                type="number"
                value={cashEGP || ""}
                onChange={(e) => setCashEGP(parseFloat(e.target.value) || 0)}
                placeholder="0"
                className="w-full px-4 py-3 border-2 border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-lg font-semibold"
              />
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 font-bold">
                ν
              </span>
            </div>
          </div>

          {/* Gold in Grams */}
          <div className="relative">
            <label className="block text-sm font-bold text-gray-700 mb-2">
              {language === "ar" ? t.calculator.goldLabel : "Gold (Grams) 🏅"}
            </label>
            <input
              type="number"
              step="0.01"
              value={goldGrams || ""}
              onChange={(e) => setGoldGrams(parseFloat(e.target.value) || 0)}
              placeholder="0"
              className="w-full px-4 py-3 border-2 border-yellow-200 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all duration-200 text-lg font-semibold"
            />
          </div>

          {/* Foreign Currency */}
          <div className="relative">
            <label className="block text-sm font-bold text-gray-700 mb-2">
              {language === "ar" ? t.calculator.foreignLabel : "Hard Currency - USD 💵"}
            </label>
            <div className="relative">
              <span className="absolute right-4 top-1/2 transform translate-y-1/2 text-gray-400 font-bold">
                $
              </span>
              <input
                type="number"
                step="0.01"
                value={foreignUSD || ""}
                onChange={(e) => setForeignUSD(parseFloat(e.target.value) || 0)}
                placeholder="0"
                className="w-full px-4 py-3 pr-8 border-2 border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 text-lg font-semibold"
              />
            </div>
          </div>
        </div>

        {/* Currency Toggle */}
        <div className="mb-8">
          <p className="text-sm font-bold text-gray-700 mb-3">
            {language === "ar" ? t.calculator.displayCurrency : "Display value in:"}
          </p>
          <div className="flex gap-3">
            {(["EGP", "USD", "GOLD"] as const).map((currency) => (
              <button
                key={currency}
                onClick={() => setCurrencyView(currency)}
                className={`px-5 py-2 rounded-lg font-bold transition-all duration-300 transform hover:scale-105 ${
                  currencyView === currency
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {currency}
              </button>
            ))}
          </div>
        </div>

        {/* Display Total Value */}
        <div className="bg-gradient-to-br from-blue-100 via-purple-100 to-blue-100 rounded-xl p-8 mb-6 border-2 border-blue-300">
          <p className="text-gray-600 text-sm mb-3 font-semibold">
            {language === "ar" ? t.calculator.totalWealth : "Your Total Real Wealth:"}
          </p>
          <p className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
            {displayValue}
          </p>
        </div>

        {/* Quick Info */}
        <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-5">
          <p className="text-sm text-gray-700 leading-relaxed">
            {language === "ar" ? t.calculator.insight : "The Real Difference: Know your actual purchasing power. When the pound drops, the number doesn't reflect reality. This tool shows you the truth."}
          </p>
        </div>
      </div>
    </div>
  );
}
