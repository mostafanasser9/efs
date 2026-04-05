"use client";

import { useEffect, useState } from "react";
import type { Language } from "@/lib/i18n";
import { useTranslation } from "@/lib/i18n";

interface RateData {
  cbe: { usd_to_egp: number; source: string };
  gold: { price_usd_per_gram: number; source: string };
  sovereign_gap: { gap_percentage: number; interpretation: string };
  fetched_at: string;
}

export default function RealTimeRatesWidget({ language }: { language: Language }) {
  const [rates, setRates] = useState<RateData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const t = useTranslation(language);

  useEffect(() => {
    const fetchRates = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/rates");
        if (!response.ok) throw new Error("Failed to fetch rates");
        const data = await response.json();
        setRates(data);
        setError(null);
      } catch (err) {
        console.error("Error fetching rates:", err);
        setError("Unable to fetch live rates");
        // Set fallback rates
        setRates({
          cbe: { usd_to_egp: 51.0, source: "CBE (Fallback)" },
          gold: { price_usd_per_gram: 65.0, source: "Gold (Fallback)" },
          sovereign_gap: { gap_percentage: 8.5, interpretation: "Market data" },
          fetched_at: new Date().toISOString(),
        });
      } finally {
        setLoading(false);
      }
    };

    fetchRates();
    // Refresh rates every 10 minutes
    const interval = setInterval(fetchRates, 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  if (!rates) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 border border-blue-200/30 backdrop-blur-sm">
        <p className="text-gray-500 text-center">{language === "ar" ? "جارِ التحميل..." : "Loading..."}</p>
      </div>
    );
  }

  const egpToUsd = 1 / rates.cbe.usd_to_egp;

  return (
    <div className="grid md:grid-cols-3 gap-4">
      {/* USD to EGP Rate */}
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white border border-blue-400/30 backdrop-blur-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-blue-100 text-sm font-semibold">
              {language === "ar" ? "سعر الصرف الرسمي" : "Official Exchange Rate"}
            </p>
            <p className="text-xs text-blue-200 mt-1">{rates.cbe.source}</p>
          </div>
          <span className="text-2xl">💵</span>
        </div>
        <div className="mt-4">
          <p className="text-4xl font-black">1 USD</p>
          <p className="text-2xl font-bold mt-2">= {rates.cbe.usd_to_egp.toFixed(2)} EGP</p>
          <p className="text-blue-200 text-xs mt-3">
            {language === "ar" ? "أو" : "Or"} 1 EGP = ${egpToUsd.toFixed(4)}
          </p>
        </div>
      </div>

      {/* Gold Price */}
      <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl shadow-lg p-6 text-white border border-yellow-400/30 backdrop-blur-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-yellow-100 text-sm font-semibold">
              {language === "ar" ? "سعر الذهب" : "Gold Price"}
            </p>
            <p className="text-xs text-yellow-200 mt-1">{rates.gold.source}</p>
          </div>
          <span className="text-2xl">🏅</span>
        </div>
        <div className="mt-4">
          <p className="text-4xl font-black">${rates.gold.price_usd_per_gram.toFixed(2)}</p>
          <p className="text-sm font-semibold mt-2">
            {language === "ar" ? "لكل جرام" : "per gram"}
          </p>
          <p className="text-yellow-200 text-xs mt-3">
            {language === "ar" ? "≈" : "≈"} {(rates.gold.price_usd_per_gram * rates.cbe.usd_to_egp).toFixed(0)}{" "}
            {language === "ar" ? "جنيه" : "EGP"}/g
          </p>
        </div>
      </div>

      {/* Sovereign Gap */}
      <div className={`bg-gradient-to-br ${rates.sovereign_gap.gap_percentage > 10 ? "from-red-500 to-red-600" : "from-green-500 to-green-600"} rounded-xl shadow-lg p-6 text-white border ${rates.sovereign_gap.gap_percentage > 10 ? "border-red-400/30" : "border-green-400/30"} backdrop-blur-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105`}>
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className={`${rates.sovereign_gap.gap_percentage > 10 ? "text-red-100" : "text-green-100"} text-sm font-semibold`}>
              {language === "ar" ? "الفجوة السيادية" : "Sovereign Gap"}
            </p>
            <p className={`text-xs mt-1 ${rates.sovereign_gap.gap_percentage > 10 ? "text-red-200" : "text-green-200"}`}>
              {rates.sovereign_gap.interpretation}
            </p>
          </div>
          <span className="text-2xl">{rates.sovereign_gap.gap_percentage > 10 ? "⚠️" : "✅"}</span>
        </div>
        <div className="mt-4">
          <p className="text-4xl font-black">{rates.sovereign_gap.gap_percentage.toFixed(1)}%</p>
          <p className="text-sm font-semibold mt-2">
            {language === "ar" ? "الفرق بين السعر الرسمي والسعر الحقيقي" : "Difference between official & market"}
          </p>
        </div>
      </div>

      {error && (
        <div className="md:col-span-3 bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm text-yellow-800">
          {language === "ar" ? "استخدام بيانات مخزنة مؤقتة" : "Using cached data"}
        </div>
      )}
    </div>
  );
}
