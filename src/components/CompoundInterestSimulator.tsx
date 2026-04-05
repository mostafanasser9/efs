"use client";

import { useState } from "react";
import { simulateWealthGrowth, calculatePurchasingPowerLoss } from "@/lib/calculations";
import { YEARS_DATA } from "@/lib/constants";
import type { Language } from "@/lib/i18n";
import { useTranslation } from "@/lib/i18n";

interface CompoundInterestSimulatorProps {
  language: Language;
}

export default function CompoundInterestSimulator({ language }: CompoundInterestSimulatorProps) {
  const [initialAmount, setInitialAmount] = useState<number>(100000);
  const [showSimulation, setShowSimulation] = useState(true);
  const t = useTranslation(language);

  const pathsData = simulateWealthGrowth(initialAmount);
  const finalYear = YEARS_DATA.CURRENT_YEAR - YEARS_DATA.BASE_YEAR;
  const finalSavingsValue = pathsData.savingsAccount.values[finalYear];
  const finalCDValue = pathsData.certificateOfDeposit.values[finalYear];
  const finalGoldValue = pathsData.goldAndAssets.values[finalYear];

  const purchasingPowerLoss = calculatePurchasingPowerLoss(initialAmount);

  const formatNumber = (num: number) =>
    num.toLocaleString(language === "ar" ? "ar-EG" : "en-US");

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-purple-200/30">
        <h2 className="text-3xl font-black mb-2 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600">
          {language === "ar" ? t.simulator.title : "Wealth Simulation: 2022 to Now"}
        </h2>
        <p className="text-gray-600 mb-8 font-semibold">
          {language === "ar" ? t.simulator.subtitle : "What would have happened to your money?"}
        </p>

        {/* Input */}
        <div className="mb-8">
          <label className="block text-sm font-bold text-gray-700 mb-2">
            {language === "ar" ? t.simulator.inputLabel : "How much did you have in 2022?"}
          </label>
          <input
            type="number"
            value={initialAmount}
            onChange={(e) => setInitialAmount(parseFloat(e.target.value) || 0)}
            placeholder={language === "ar" ? "أدخل المبلغ" : "Enter amount"}
            className="w-full px-4 py-4 border-2 border-purple-200 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-lg font-semibold"
          />
        </div>

        {/* Reality Check */}
        <div className="bg-gradient-to-r from-red-50 to-red-100 border-l-4 border-red-600 rounded-lg p-6 mb-8">
          <p className="font-bold text-red-800 mb-3 text-lg">
            🚨 {language === "ar" ? t.simulator.realityCheck : "Reality Check"}
          </p>
          <p className="text-sm text-gray-700 mb-3 leading-relaxed">
            {language === "ar" ? t.simulator.realityCheckText : "If you left"}{" "}
            <span className="font-bold text-red-600">{formatNumber(initialAmount)}</span>{" "}
            {language === "ar" ? t.simulator.realityCheckText2 : "in your regular account..."}
          </p>
          <p className="text-2xl font-black text-red-600 mb-2">
            {language === "ar" ? t.simulator.realityCheckResult : "Its real value dropped to"}{" "}
            {formatNumber(finalSavingsValue)}
          </p>
          <p className="text-sm text-gray-700">
            {language === "ar" ? t.simulator.realityCheckNote : "You lost"}{" "}
            <span className="text-red-600 font-bold">{purchasingPowerLoss.lossPercent}%</span>{" "}
            {language === "ar" ? t.simulator.realityCheckNote2 : "of your purchasing power"}
          </p>
        </div>

        {/* Results Grid */}
        {showSimulation && (
          <div className="space-y-4 mb-8">
            {/* Path 1: Savings */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-6 border-l-4 border-gray-400 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-bold text-gray-800">
                    {language === "ar" ? t.simulator.path1Title : "Path 1: Regular Account"}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    {language === "ar" ? t.simulator.path1Desc : "(No interest)"}
                  </p>
                </div>
                <p className="text-3xl">📉</p>
              </div>
              <p className="text-3xl font-black text-gray-700 mt-3">
                {formatNumber(finalSavingsValue)}
              </p>
              <p className="text-xs text-gray-600 mt-2">
                {language === "ar" ? t.simulator.path1Lost : "You lost"}{" "}
                {formatNumber(initialAmount - finalSavingsValue)}
              </p>
            </div>

            {/* Path 2: Certificates of Deposit */}
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-6 border-l-4 border-blue-500 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-bold text-blue-800">
                    {language === "ar" ? t.simulator.path2Title : "Path 2: Certificates of Deposit"}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    {language === "ar" ? t.simulator.path2Desc : "(~27% annual interest)"}
                  </p>
                </div>
                <p className="text-3xl">📈</p>
              </div>
              <p className="text-3xl font-black text-blue-700 mt-3">
                {formatNumber(finalCDValue)}
              </p>
              <p className="text-xs text-gray-600 mt-2">
                {language === "ar" ? t.simulator.path2Gained : "You gained"}{" "}
                <span className="text-green-600 font-bold">
                  +{formatNumber(finalCDValue - initialAmount)}
                </span>
              </p>
            </div>

            {/* Path 3: Gold & Assets */}
            <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-lg p-6 border-l-4 border-yellow-500 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-bold text-yellow-800">
                    {language === "ar" ? t.simulator.path3Title : "Path 3: Gold & Assets"}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    {language === "ar" ? t.simulator.path3Desc : "(~6% annual return)"}
                  </p>
                </div>
                <p className="text-3xl">🏅</p>
              </div>
              <p className="text-3xl font-black text-yellow-700 mt-3">
                {formatNumber(finalGoldValue)}
              </p>
              <p className="text-xs text-gray-600 mt-2">
                {language === "ar" ? t.simulator.path3Gained : "You gained"}{" "}
                <span className="text-green-600 font-bold">
                  +{formatNumber(finalGoldValue - initialAmount)}
                </span>
              </p>
            </div>
          </div>
        )}

        {/* Comparison Summary */}
        {showSimulation && (
          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6 mb-8 border border-green-200">
            <p className="font-bold text-gray-800 mb-4 text-lg">
              🎯 {language === "ar" ? t.simulator.comparisonTitle : "Final Verdict"}
            </p>
            <div className="space-y-3 text-sm">
              <p>
                <span className="font-bold text-gray-700">
                  {language === "ar" ? t.simulator.loserPath : "The Losing Path"}:
                </span>{" "}
                {formatNumber(finalSavingsValue)}
              </p>
              <p>
                <span className="font-bold text-gray-700">
                  {language === "ar" ? t.simulator.middlePath : "The Middle Path"}:
                </span>{" "}
                {formatNumber(finalCDValue)}{" "}
                <span className="text-green-600 font-bold">
                  +{formatNumber(finalCDValue - finalSavingsValue)}
                </span>
              </p>
              <p>
                <span className="font-bold text-gray-700">
                  {language === "ar" ? t.simulator.safePath : "The Safe Path"}:
                </span>{" "}
                {formatNumber(finalGoldValue)}{" "}
                <span className="text-green-600 font-bold">
                  +{formatNumber(finalGoldValue - finalSavingsValue)}
                </span>
              </p>
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border-l-4 border-purple-600 rounded-lg p-6">
          <p className="font-bold text-purple-800 mb-3 text-lg">
            ⚡ {language === "ar" ? t.simulator.callToAction : "The Critical Moment"}
          </p>
          <p className="text-sm text-gray-700 mb-4 leading-relaxed">
            {language === "ar"
              ? t.simulator.callToActionText
              : "You now know the difference. Your money cannot wait."}
          </p>
          <p className="text-sm font-semibold text-purple-800">
            {language === "ar"
              ? t.simulator.callToActionQuestion
              : "The question isn't 'Should I move?' It's 'Why haven't I moved yet?'"}
          </p>
        </div>
      </div>
    </div>
  );
}
