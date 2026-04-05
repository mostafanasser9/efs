"use client";

import { useState, useMemo } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { calculateGoldZakat, calculateSilverZakat } from "@/lib/zakatCalculator";

interface ZakatResult {
  totalGoldGrams24k: number;
  nisabThreshold: number;
  zakatableAmount: number;
  zakatAmountGrams: number;
  zakatAmountEgp: number;
  nisabMet: boolean;
}

export function ZakatCalculator() {
  const { language } = useLanguage();

  const [inputs, setInputs] = useState({
    gold24k: 100,
    gold22k: 0,
    gold21k: 0,
    gold18k: 0,
    silver: 0,
    goldPricePerGram: 8370, // EGP
    silverPricePerGram: 420, // EGP
    exchangeRate: 51,
  });

  const results = useMemo(() => {
    const goldResult = calculateGoldZakat(
      {
        gold24k: inputs.gold24k,
        gold22k: inputs.gold22k,
        gold21k: inputs.gold21k,
        gold18k: inputs.gold18k,
      },
      inputs.goldPricePerGram,
      inputs.exchangeRate
    );

    const silverResult = calculateSilverZakat(
      inputs.silver,
      inputs.silverPricePerGram,
      inputs.exchangeRate
    );

    const totalZakatEgp = goldResult.zakatAmountEgp + silverResult.zakatAmountEgp;

    return {
      gold: goldResult,
      silver: silverResult,
      totalZakatEgp,
      totalZakatUsd: totalZakatEgp / inputs.exchangeRate,
    };
  }, [inputs]);

  const handleInputChange = (field: keyof typeof inputs, value: string) => {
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
          {language === "ar"
            ? "حاسبة الزكاة (الذهب والفضة)"
            : "Zakat Calculator (Gold & Silver)"}
        </h3>

        {/* Gold Inputs */}
        <div className="mb-6">
          <h4 className="text-xs font-semibold text-gray-500 mb-3">
            {language === "ar" ? "الذهب (بالغرام)" : "Gold (grams)"}
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {(
              [
                { key: "gold24k", label: "24K" },
                { key: "gold22k", label: "22K" },
                { key: "gold21k", label: "21K" },
                { key: "gold18k", label: "18K" },
              ] as const
            ).map(({ key, label }) => (
              <div key={key}>
                <label className="block text-xs text-gray-600 mb-1">
                  {label}
                </label>
                <input
                  type="number"
                  value={inputs[key]}
                  onChange={(e) => handleInputChange(key, e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Silver Input */}
        <div className="mb-6">
          <label className="block text-xs font-semibold text-gray-500 mb-2">
            {language === "ar" ? "الفضة (بالغرام)" : "Silver (grams)"}
          </label>
          <input
            type="number"
            value={inputs.silver}
            onChange={(e) => handleInputChange("silver", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
          />
        </div>

        {/* Prices */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs text-gray-600 mb-2">
              {language === "ar" ? "سعر الذهب (جنيه/غرام)" : "Gold Price (EGP/g)"}
            </label>
            <input
              type="number"
              value={inputs.goldPricePerGram}
              onChange={(e) =>
                handleInputChange("goldPricePerGram", e.target.value)
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-600 mb-2">
              {language === "ar"
                ? "سعر الفضة (جنيه/غرام)"
                : "Silver Price (EGP/g)"}
            </label>
            <input
              type="number"
              value={inputs.silverPricePerGram}
              onChange={(e) =>
                handleInputChange("silverPricePerGram", e.target.value)
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-600 mb-2">
              {language === "ar" ? "سعر الصرف" : "Exchange Rate"}
            </label>
            <input
              type="number"
              value={inputs.exchangeRate}
              onChange={(e) => handleInputChange("exchangeRate", e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="space-y-4">
        {/* Gold Zakat */}
        <div className="border border-gray-200 rounded-lg p-6 bg-white">
          <h4 className="text-sm font-semibold text-gray-600 mb-4">
            {language === "ar" ? "زكاة الذهب" : "Gold Zakat"}
          </h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600">
                {language === "ar" ? "إجمالي الذهب (24ق)" : "Total Gold (24K)"}
              </span>
              <div className="text-lg font-semibold text-gray-900">
                {results.gold.totalGoldGrams24k.toFixed(2)} g
              </div>
            </div>
            <div>
              <span className="text-gray-600">
                {language === "ar" ? "حد النصاب" : "Nisab Threshold"}
              </span>
              <div className="text-lg font-semibold text-gray-900">85 g</div>
            </div>
            <div>
              <span className="text-gray-600">
                {language === "ar" ? "الزكاة الواجبة (غرام)" : "Zakat Due (grams)"}
              </span>
              <div className="text-lg font-semibold text-gray-900">
                {results.gold.zakatAmountGrams.toFixed(2)} g
              </div>
            </div>
            <div>
              <span className="text-gray-600">
                {language === "ar" ? "الزكاة الواجبة (جنيه)" : "Zakat Due (EGP)"}
              </span>
              <div className="text-lg font-semibold text-gray-900">
                ₪{results.gold.zakatAmountEgp.toLocaleString()}
              </div>
            </div>
          </div>
          {!results.gold.nisabMet && (
            <p className="mt-3 text-xs text-orange-600">
              {language === "ar"
                ? "بعد لم تصل الى حد النصاب"
                : "Gold amount below nisab threshold"}
            </p>
          )}
        </div>

        {/* Silver Zakat */}
        <div className="border border-gray-200 rounded-lg p-6 bg-white">
          <h4 className="text-sm font-semibold text-gray-600 mb-4">
            {language === "ar" ? "زكاة الفضة" : "Silver Zakat"}
          </h4>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600">
                {language === "ar" ? "إجمالي الفضة" : "Total Silver"}
              </span>
              <div className="text-lg font-semibold text-gray-900">
                {inputs.silver.toFixed(2)} g
              </div>
            </div>
            <div>
              <span className="text-gray-600">
                {language === "ar" ? "حد النصاب" : "Nisab Threshold"}
              </span>
              <div className="text-lg font-semibold text-gray-900">595 g</div>
            </div>
            <div>
              <span className="text-gray-600">
                {language === "ar" ? "الزكاة الواجبة (غرام)" : "Zakat Due (grams)"}
              </span>
              <div className="text-lg font-semibold text-gray-900">
                {results.silver.zakatAmountGrams.toFixed(2)} g
              </div>
            </div>
            <div>
              <span className="text-gray-600">
                {language === "ar" ? "الزكاة الواجبة (جنيه)" : "Zakat Due (EGP)"}
              </span>
              <div className="text-lg font-semibold text-gray-900">
                ₪{results.silver.zakatAmountEgp.toLocaleString()}
              </div>
            </div>
          </div>
          {!results.silver.nisabMet && (
            <p className="mt-3 text-xs text-orange-600">
              {language === "ar"
                ? "الفضة لم تصل الى حد النصاب"
                : "Silver amount below nisab threshold"}
            </p>
          )}
        </div>

        {/* Total Zakat */}
        <div className="border-2 border-gray-800 rounded-lg p-6 bg-white">
          <h4 className="text-sm font-semibold text-gray-600 mb-4">
            {language === "ar" ? "إجمالي الزكاة الواجبة" : "Total Zakat Due"}
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <span className="text-gray-600 text-sm">
                {language === "ar" ? "بالجنيه المصري" : "In Egyptian Pounds"}
              </span>
              <div className="text-3xl font-bold text-gray-900">
                ₪{results.totalZakatEgp.toLocaleString()}
              </div>
            </div>
            <div>
              <span className="text-gray-600 text-sm">
                {language === "ar" ? "بالدولار الأمريكي" : "In US Dollars"}
              </span>
              <div className="text-3xl font-bold text-gray-900">
                ${results.totalZakatUsd.toLocaleString("en-US", {
                  maximumFractionDigits: 0,
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
