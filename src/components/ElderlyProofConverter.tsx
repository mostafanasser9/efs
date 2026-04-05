"use client";

import { useState } from "react";
import { calculatePensionSplit } from "@/lib/calculations";
import { PENSION_ALLOCATION } from "@/lib/constants";
import type { Language } from "@/lib/i18n";
import { useTranslation } from "@/lib/i18n";

interface ElderlyProofConverterProps {
  language: Language;
}

export default function ElderlyProofConverter({ language }: ElderlyProofConverterProps) {
  const [monthlyPension, setMonthlyPension] = useState<number>(0);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const t = useTranslation(language);

  const { amounts, breakdown } = calculatePensionSplit(monthlyPension);

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-green-200/30">
        <h2 className="text-3xl font-black mb-2 bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-emerald-600">
          {language === "ar" ? t.pension.title : "Pension Shield - Safety Plan"}
        </h2>
        <p className="text-gray-600 mb-8 font-semibold">
          {language === "ar" ? t.pension.subtitle : "Enter your monthly pension and we'll help you divide it wisely"}
        </p>

        {/* Input */}
        <div className="mb-8">
          <label className="block text-sm font-bold text-gray-700 mb-2">
            {language === "ar" ? t.pension.pensionLabel : "Your Monthly Pension"}
          </label>
          <input
            type="number"
            value={monthlyPension || ""}
            onChange={(e) => setMonthlyPension(parseFloat(e.target.value) || 0)}
            placeholder={language === "ar" ? "أدخل مبلغ معاشك" : "Enter your pension"}
            className="w-full px-4 py-4 border-2 border-green-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 text-lg font-semibold"
          />
          <p className="text-xs text-gray-500 mt-2 font-semibold">
            {language === "ar" ? t.pension.pensionNote : "Suggested: 30% gold, 20% hard currency, 50% daily expenses"}
          </p>
        </div>

        {monthlyPension > 0 && (
          <>
            {/* Visual Breakdown */}
            <div className="space-y-4 mb-8">
              {/* Gold */}
              <div className="border-l-4 border-yellow-500 bg-gradient-to-r from-yellow-50 to-yellow-100 p-6 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-3xl">🏅</p>
                    <p className="font-bold text-gray-800 mt-1">
                      {language === "ar" ? t.pension.gold : "Gold"}
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                      {language === "ar" ? t.pension.goldPercent : "30% of your pension"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black text-yellow-600">
                      {breakdown.gold.egp.toLocaleString(language === "ar" ? "ar-EG" : "en-US")}
                    </p>
                    <p className="text-xs text-gray-600">
                      {language === "ar" ? "جنيه مصري" : "EGP"}
                    </p>
                  </div>
                </div>
                {showBreakdown && (
                  <div className="text-xs text-gray-600 bg-white/50 p-3 rounded mt-2 border border-yellow-200">
                    <p>💵 {breakdown.gold.usd.toFixed(2)} USD</p>
                    <p>
                      🏅 {breakdown.gold.grams.toFixed(2)} {language === "ar" ? "جرام ذهب" : "grams"}
                    </p>
                  </div>
                )}
              </div>

              {/* Hard Currency */}
              <div className="border-l-4 border-blue-500 bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-3xl">💵</p>
                    <p className="font-bold text-gray-800 mt-1">
                      {language === "ar" ? t.pension.hardCurrency : "Hard Currency"}
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                      {language === "ar" ? t.pension.hardCurrencyPercent : "20% of your pension"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black text-blue-600">
                      {breakdown.hardCurrency.egp.toLocaleString(language === "ar" ? "ar-EG" : "en-US")}
                    </p>
                    <p className="text-xs text-gray-600">
                      {language === "ar" ? "جنيه مصري" : "EGP"}
                    </p>
                  </div>
                </div>
                {showBreakdown && (
                  <div className="text-xs text-gray-600 bg-white/50 p-3 rounded mt-2 border border-blue-200">
                    <p>💵 {breakdown.hardCurrency.usd.toFixed(2)} USD</p>
                  </div>
                )}
              </div>

              {/* Daily Expenses */}
              <div className="border-l-4 border-red-500 bg-gradient-to-r from-red-50 to-red-100 p-6 rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-3xl">🍞</p>
                    <p className="font-bold text-gray-800 mt-1">
                      {language === "ar" ? t.pension.dailyExpenses : "Daily Expenses"}
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                      {language === "ar" ? t.pension.dailyExpensesPercent : "50% of your pension"}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black text-red-600">
                      {breakdown.immediate.egp.toLocaleString(language === "ar" ? "ar-EG" : "en-US")}
                    </p>
                    <p className="text-xs text-gray-600">
                      {language === "ar" ? "جنيه مصري" : "EGP"}
                    </p>
                  </div>
                </div>
                {showBreakdown && (
                  <div className="text-xs text-gray-600 bg-white/50 p-3 rounded mt-2 border border-red-200">
                    <p>💵 {breakdown.immediate.usd.toFixed(2)} USD</p>
                  </div>
                )}
              </div>
            </div>

            {/* Toggle Breakdown */}
            <button
              onClick={() => setShowBreakdown(!showBreakdown)}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 mb-6"
            >
              {showBreakdown ? (language === "ar" ? "إخفاء" : "Hide") : (language === "ar" ? "اعرض" : "Show")} {language === "ar" ? "التفاصيل" : "Details"}
            </button>

            {/* Simple Advice Card */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-600 rounded-lg p-6">
              <p className="font-bold text-green-800 mb-3">💡 {language === "ar" ? "نصيحة حكيمة" : "Wise Advice"}:</p>
              <p className="text-sm text-gray-700 leading-relaxed">
                {language === "ar"
                  ? t.pension.advice
                  : "Save 30% of your pension in gold. Save 20% in dollars because the pound will decline. Use the remaining 50% for daily living."}
              </p>
            </div>
          </>
        )}

        {monthlyPension === 0 && (
          <div className="text-center text-gray-400 py-16">
            <p className="text-lg font-semibold">
              {language === "ar" ? t.pension.enterAmount : "Enter your pension amount to start 👆"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
