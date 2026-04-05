"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useTranslation } from "@/lib/i18n";
import { Button } from "@/components/ui/button";

interface MarketData {
  isagha?: {
    gold: Array<{
      karat: number;
      sell_egp: number;
      buy_egp: number;
      change_egp?: number;
      change_percentage?: number;
    }>;
    silver?: { price_per_gram: number };
    goldCoin?: { price_egp: number };
    source?: string;
  };
  exchangeRate?: {
    usd_to_egp: number;
    source?: string;
  };
  fetched_at?: string;
}

export function MarketDataDisplay() {
  const { language } = useLanguage();
  const t = useTranslation(language);
  const [marketData, setMarketData] = useState<MarketData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/rates");
        if (!response.ok) throw new Error("Failed to fetch data");
        const data = await response.json();
        setMarketData(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5 * 60 * 1000); // Refresh every 5 minutes
    return () => clearInterval(interval);
  }, []);

  if (loading && !marketData)
    return (
      <div className="text-center text-gray-500">
        {language === "ar" ? "جاري تحميل البيانات..." : "Loading data..."}
      </div>
    );

  return (
    <div className="space-y-6">
      {/* Exchange Rate */}
      <div className="border border-gray-200 rounded-lg p-6 bg-white">
        <h3 className={`text-sm font-semibold text-gray-600 mb-4`}>
          {language === "ar" ? "سعر الصرف الحالي" : "Current Exchange Rate"}
        </h3>
        <div className="flex items-baseline justify-between">
          <div>
            <span className="text-3xl font-bold text-gray-900">
              {marketData?.exchangeRate?.usd_to_egp.toFixed(2) || "51.00"}
            </span>
            <span className="text-gray-600 mr-2">
              {language === "ar" ? "جنيه/دولار" : "EGP/USD"}
            </span>
          </div>
          <span className="text-xs text-gray-500">
            {marketData?.exchangeRate?.source || "CBE"}
          </span>
        </div>
        {marketData?.fetched_at && (
          <p className="text-xs text-gray-500 mt-2">
            {language === "ar" ? "تم التحديث: " : "Updated: "}
            {new Date(marketData.fetched_at).toLocaleTimeString(
              language === "ar" ? "ar-EG" : "en-US"
            )}
          </p>
        )}
      </div>

      {/* Gold Prices by Karat */}
      <div className="border border-gray-200 rounded-lg p-6 bg-white">
        <h3 className="text-sm font-semibold text-gray-600 mb-4">
          {language === "ar" ? "أسعار الذهب" : "Gold Prices"}
          <span className="text-xs text-gray-500 ml-2 font-normal">
            ({language === "ar" ? "للغرام" : "per gram"})
          </span>
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {marketData?.isagha?.gold?.map((item) => (
            <div key={item.karat} className="border-l-4 border-yellow-500 pl-4">
              <div className="text-xs text-gray-500 mb-1">
                {item.karat}{language === "ar" ? " قيراط" : " K"}
              </div>
              <div className="text-lg font-semibold text-gray-900">
                ₪{item.sell_egp.toFixed(0)}
              </div>
              {item.change_percentage !== undefined && (
                <div
                  className={`text-xs mt-1 ${
                    item.change_percentage >= 0
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {item.change_percentage >= 0 ? "+" : ""}
                  {item.change_percentage.toFixed(2)}%
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Auto-refresh indicator */}
      {error && (
        <div className="border border-red-200 bg-red-50 rounded-lg p-4">
          <p className="text-sm text-red-600">
            {language === "ar"
              ? "خطأ في تحميل البيانات المباشرة - بيانات بديلة معروضة"
              : "Error loading live data - fallback data displayed"}
          </p>
        </div>
      )}
    </div>
  );
}
