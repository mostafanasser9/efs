"use client";

import { useState, useMemo } from "react";
import { useLanguage } from "@/context/LanguageContext";

const KARAT_TO_24K = {
  24: 1,
  22: 22 / 24,
  21: 21 / 24,
  18: 18 / 24,
};

export function GoldSilverCalculator({
  goldPrice24k = 8370,
  silverPrice = 420,
  exchangeRate = 51,
}: {
  goldPrice24k?: number;
  silverPrice?: number;
  exchangeRate?: number;
}) {
  const { language } = useLanguage();

  const [inputs, setInputs] = useState({
    gold24k: 10,
    gold22k: 0,
    gold21k: 0,
    gold18k: 0,
    silver: 100,
  });

  const calculations = useMemo(() => {
    // Calculate total gold in 24k equivalent
    const total24kEquivalent =
      inputs.gold24k * KARAT_TO_24K[24] +
      inputs.gold22k * KARAT_TO_24K[22] +
      inputs.gold21k * KARAT_TO_24K[21] +
      inputs.gold18k * KARAT_TO_24K[18];

    const goldValueEgp = total24kEquivalent * goldPrice24k;
    const silverValueEgp = inputs.silver * silverPrice;
    const totalValueEgp = goldValueEgp + silverValueEgp;
    const totalValueUsd = totalValueEgp / exchangeRate;

    // Calculate individual values
    const goldByKarat = {
      gold24k: inputs.gold24k * goldPrice24k,
      gold22k: inputs.gold22k * (goldPrice24k * KARAT_TO_24K[22]),
      gold21k: inputs.gold21k * (goldPrice24k * KARAT_TO_24K[21]),
      gold18k: inputs.gold18k * (goldPrice24k * KARAT_TO_24K[18]),
    };

    return {
      total24kEquivalent,
      goldValueEgp,
      goldValueUsd: goldValueEgp / exchangeRate,
      silverValueEgp,
      silverValueUsd: silverValueEgp / exchangeRate,
      totalValueEgp,
      totalValueUsd,
      goldByKarat,
    };
  }, [inputs, goldPrice24k, silverPrice, exchangeRate]);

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
            ? "حاسبة الذهب والفضة"
            : "Gold & Silver Calculator"}
        </h3>

        {/* Gold Inputs */}
        <div className="mb-6">
          <h4 className="text-xs font-semibold text-gray-500 mb-3">
            {language === "ar" ? "الذهب (بالغرام)" : "Gold (grams)"}
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {(
              [
                { key: "gold24k" as const, label: "24K" },
                { key: "gold22k" as const, label: "22K" },
                { key: "gold21k" as const, label: "21K" },
                { key: "gold18k" as const, label: "18K" },
              ]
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
        <div>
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
      </div>

      {/* Gold Breakdown */}
      <div className="border border-gray-200 rounded-lg p-6 bg-white">
        <h4 className="text-sm font-semibold text-gray-600 mb-4">
          {language === "ar" ? "قيمة الذهب حسب العيار" : "Gold Value by Karat"}
        </h4>
        <div className="space-y-3">
          {(
            [
              { key: "gold24k", label: "24K" },
              { key: "gold22k", label: "22K" },
              { key: "gold21k", label: "21K" },
              { key: "gold18k", label: "18K" },
            ] as const
          ).map(({ key, label }) => (
            <div
              key={key}
              className="flex justify-between items-center pb-2 border-b border-gray-100"
            >
              <span className="text-sm text-gray-600">{label}</span>
              <span className="font-semibold text-gray-900">
                ₪{calculations.goldByKarat[key].toLocaleString("en-US", {
                  maximumFractionDigits: 0,
                })}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Summary Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Gold Summary */}
        <div className="border border-gray-200 rounded-lg p-6 bg-white">
          <h4 className="text-sm font-semibold text-gray-600 mb-4">
            {language === "ar" ? "ملخص الذهب" : "Gold Summary"}
          </h4>
          <div className="space-y-3">
            <div>
              <span className="text-xs text-gray-600">
                {language === "ar"
                  ? "القيراط 24 المعادل"
                  : "24K Equivalent"}
              </span>
              <div className="text-lg font-semibold text-gray-900">
                {calculations.total24kEquivalent.toFixed(2)} g
              </div>
            </div>
            <div>
              <span className="text-xs text-gray-600">
                {language === "ar" ? "القيمة بالجنيه" : "Value (EGP)"}
              </span>
              <div className="text-lg font-semibold text-gray-900">
                ₪{calculations.goldValueEgp.toLocaleString("en-US", {
                  maximumFractionDigits: 0,
                })}
              </div>
            </div>
            <div>
              <span className="text-xs text-gray-600">
                {language === "ar" ? "القيمة بالدولار" : "Value (USD)"}
              </span>
              <div className="text-lg font-semibold text-gray-900">
                ${calculations.goldValueUsd.toLocaleString("en-US", {
                  maximumFractionDigits: 0,
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Silver Summary */}
        <div className="border border-gray-200 rounded-lg p-6 bg-white">
          <h4 className="text-sm font-semibold text-gray-600 mb-4">
            {language === "ar" ? "ملخص الفضة" : "Silver Summary"}
          </h4>
          <div className="space-y-3">
            <div>
              <span className="text-xs text-gray-600">
                {language === "ar" ? "الكمية الإجمالية" : "Total Amount"}
              </span>
              <div className="text-lg font-semibold text-gray-900">
                {inputs.silver.toFixed(2)} g
              </div>
            </div>
            <div>
              <span className="text-xs text-gray-600">
                {language === "ar" ? "القيمة بالجنيه" : "Value (EGP)"}
              </span>
              <div className="text-lg font-semibold text-gray-900">
                ₪{calculations.silverValueEgp.toLocaleString("en-US", {
                  maximumFractionDigits: 0,
                })}
              </div>
            </div>
            <div>
              <span className="text-xs text-gray-600">
                {language === "ar" ? "القيمة بالدولار" : "Value (USD)"}
              </span>
              <div className="text-lg font-semibold text-gray-900">
                ${calculations.silverValueUsd.toLocaleString("en-US", {
                  maximumFractionDigits: 0,
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Total Value */}
      <div className="border-2 border-gray-800 rounded-lg p-6 bg-white">
        <h4 className="text-sm font-semibold text-gray-600 mb-4">
          {language === "ar" ? "الإجمالي" : "Total Value"}
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <span className="text-gray-600 text-sm">
              {language === "ar" ? "بالجنيه المصري" : "In Egyptian Pounds"}
            </span>
            <div className="text-3xl font-bold text-gray-900">
              ₪{calculations.totalValueEgp.toLocaleString("en-US", {
                maximumFractionDigits: 0,
              })}
            </div>
          </div>
          <div>
            <span className="text-gray-600 text-sm">
              {language === "ar" ? "بالدولار الأمريكي" : "In US Dollars"}
            </span>
            <div className="text-3xl font-bold text-gray-900">
              ${calculations.totalValueUsd.toLocaleString("en-US", {
                maximumFractionDigits: 0,
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
