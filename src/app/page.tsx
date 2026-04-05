"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useTranslation } from "@/lib/i18n";
import RealWorthCalculator from "@/components/RealWorthCalculator";
import ElderlyProofConverter from "@/components/ElderlyProofConverter";
import CompoundInterestSimulator from "@/components/CompoundInterestSimulator";
import RealTimeRatesWidget from "@/components/RealTimeRatesWidget";

export default function Home() {
  const { language, toggleLanguage } = useLanguage();
  const t = useTranslation(language);
  const [activeTab, setActiveTab] = useState("calculator");

  return (
    <main className={`min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 ${language === "ar" ? "text-right" : "text-left"}`}>
      {/* Modern Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-10 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
          <div className="absolute top-0 left-10 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 py-16 flex justify-between items-center">
          <div>
            <h1 className="text-5xl font-black mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">
              🛡️ {language === "ar" ? "الدرع المالي" : "Financial Shield"}
            </h1>
            <p className="text-blue-100 text-xl font-semibold mb-2">
              {language === "ar" ? t.header.subtitle : t.header.subtitle}
            </p>
            <p className="text-blue-200/90 text-sm max-w-xl">
              {language === "ar" ? t.header.description : t.header.description}
            </p>
          </div>

          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="px-6 py-3 rounded-full bg-white/20 hover:bg-white/30 transition-all duration-300 font-bold text-sm border border-white/30 backdrop-blur-sm"
          >
            {language === "ar" ? "🌍 EN" : "🌍 العربية"}
          </button>
        </div>
      </div>

      {/* Real-time Rates Widget */}
      <div className="max-w-6xl mx-auto px-4 -mt-8 relative z-10 mb-8">
        <RealTimeRatesWidget language={language} />
      </div>

      {/* Navigation Tabs */}
      <div className="sticky top-0 bg-white/80 backdrop-blur-md shadow-lg z-50 border-b border-blue-200/50">
        <div className="max-w-6xl mx-auto">
          <div className="flex overflow-x-auto">
            {[
              {
                id: "calculator",
                label: language === "ar" ? t.nav.calculator : "My Wealth",
                icon: "📊",
              },
              {
                id: "pension",
                label: language === "ar" ? t.nav.pension : "Pension Plan",
                icon: "👴",
              },
              {
                id: "simulator",
                label: language === "ar" ? t.nav.simulator : "Financial Forecast",
                icon: "📈",
              },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-4 font-semibold whitespace-nowrap transition-all duration-300 border-b-2 ${
                  activeTab === tab.id
                    ? "border-blue-600 text-blue-600 bg-blue-50/30"
                    : "border-transparent text-gray-600 hover:text-blue-600"
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Calculator Tab */}
        {activeTab === "calculator" && (
          <div className="animate-fadeIn">
            <RealWorthCalculator language={language} />
          </div>
        )}

        {/* Pension Tab */}
        {activeTab === "pension" && (
          <div className="animate-fadeIn">
            <ElderlyProofConverter language={language} />
          </div>
        )}

        {/* Simulator Tab */}
        {activeTab === "simulator" && (
          <div className="animate-fadeIn">
            <CompoundInterestSimulator language={language} />
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-gray-100 py-16 mt-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* About */}
            <div>
              <h3 className="font-bold text-white mb-3 text-lg">
                {language === "ar" ? t.footer.about : "About"}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {language === "ar"
                  ? t.footer.aboutDesc
                  : "Built with passion by someone who understands the cost of financial vulnerability."}
              </p>
            </div>

            {/* Features */}
            <div>
              <h3 className="font-bold text-white mb-3 text-lg">
                {language === "ar" ? t.footer.features : "Features"}
              </h3>
              <ul className="text-sm text-gray-400 space-y-2">
                <li>✓ {language === "ar" ? "حساب ثروتك الحقيقية" : "Real wealth calculation"}</li>
                <li>✓ {language === "ar" ? "خطة آمان شاملة" : "Comprehensive safety plan"}</li>
                <li>✓ {language === "ar" ? "محاكاة سيناريوهات" : "Scenario simulation"}</li>
                <li>✓ {language === "ar" ? "خالي من البيانات" : "No data collection"}</li>
              </ul>
            </div>

            {/* Privacy */}
            <div>
              <h3 className="font-bold text-white mb-3 text-lg">
                {language === "ar" ? t.footer.privacy : "Privacy"}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {language === "ar"
                  ? t.footer.privacyDesc
                  : "Your wealth stays yours. All data is stored locally on your device."}
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-slate-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-gray-400">
                {language === "ar" ? t.footer.madeWith : "Made with ❤️ for those who understand | 2026"}
              </p>
              <p className="text-xs text-gray-500">
                {language === "ar" ? t.footer.disclaimer : "Educational tool only. Consult a financial advisor before investing."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
