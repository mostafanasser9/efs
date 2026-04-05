export type Language = "en" | "ar";

export const translations = {
  en: {
    nav: {
      calculator: "My Wealth",
      pension: "Pension Plan",
      simulator: "Financial Forecast",
    },
    header: {
      title: "Financial Shield",
      subtitle: "Protect Your Wealth From Currency Collapse",
      description:
        "In times of financial crisis, having money isn't enough. You need wisdom.",
    },
    footer: {
      about: "About This Tool",
      aboutDesc:
        "Built with passion by someone who understands the cost of financial vulnerability.",
      features: "Features",
      privacy: "Privacy",
      privacyDesc:
        "Your wealth stays yours. All data is stored locally on your device. Nothing is sent to any server.",
      madeWith: "Made with ❤️ for Egyptians who understand | 2026",
      disclaimer:
        "Educational tool only. Consult a financial advisor before making investment decisions.",
    },
    calculator: {
      title: "Calculate Your Real Worth",
      subtitle: "Know the true value of your assets",
      cashLabel: "Cash - Egyptian Pound (EGP)",
      goldLabel: "Gold (Grams) 🏅",
      foreignLabel: "Hard Currency - US Dollar (USD) 💵",
      displayCurrency: "Display value in:",
      totalWealth: "Your Total Real Wealth:",
      insight:
        "The Real Difference: Know your actual purchasing power. When the pound drops from 30 to 54, the number doesn't reflect reality. This tool shows you the truth.",
    },
    pension: {
      title: "Pension Shield - Safety Plan for Retirees",
      subtitle: "Enter your monthly pension and we'll help you divide it wisely",
      pensionLabel: "Your Monthly Pension (Egyptian Pounds)",
      pensionPlaceholder: "Enter your pension amount",
      pensionNote:
        "Suggested allocation: 30% gold, 20% hard currency, 50% daily expenses",
      gold: "Gold",
      goldPercent: "30% of your pension",
      hardCurrency: "Hard Currency",
      hardCurrencyPercent: "20% of your pension",
      dailyExpenses: "Daily Expenses",
      dailyExpensesPercent: "50% of your pension",
      toggleDetails: "Show / Hide other currency details",
      adviceTitle: "💡 Wise Advice:",
      advice:
        "Save 30% of your pension in gold (easier than buying jewelry). Save 20% in dollars because the pound will continue to decline. Use the remaining 50% for your daily living.",
      enterAmount: "Enter your pension amount to start 👆",
    },
    simulator: {
      title: "Wealth Simulation: 2022 to Now",
      subtitle: "What would have happened to your money with different decisions",
      inputLabel: "How much did you have in 2022? (Egyptian Pounds)",
      inputPlaceholder: "Enter the amount",
      realityCheck: "🚨 Reality Check:",
      realityCheckText: "If you left",
      realityCheckText2: "pounds in your regular account (with no returns)...",
      realityCheckResult: "its real value dropped to",
      realityCheckNote: "You lost",
      realityCheckNote2: "% of your purchasing power 📉",
      path1Title: "Path 1: Regular Account",
      path1Desc: "(No interest - money sitting at home)",
      path1Lost: "You lost",
      path2Title: "Path 2: Certificates of Deposit",
      path2Desc: "(~27% annual interest - better than savings)",
      path2Gained: "You gained",
      path3Title: "Path 3: Gold & Assets",
      path3Desc: "(~6% annual return - safer & more secure)",
      path3Gained: "You gained",
      comparisonTitle: "🎯 Final Verdict:",
      loserPath: "The Losing Path:",
      middlePath: "The Middle Path:",
      middlePathNote: "Difference:",
      safePath: "The Safe Path:",
      safePathNote: "Difference from loser:",
      callToAction: "⚡ The Critical Moment:",
      callToActionText:
        "You now know the difference. Your money cannot wait. Every day without protection, you lose purchasing power.",
      callToActionQuestion:
        "The question isn't 'Should I move?' It's 'Why haven't I moved yet?'",
    },
    common: {
      egp: "EGP",
      usd: "USD",
      gold: "GOLD",
    },
  },
  ar: {
    nav: {
      calculator: "احسب ثروتك",
      pension: "خطة المعاش",
      simulator: "محاكاة 2022-2026",
    },
    header: {
      title: "🛡️ الدرع المالي المصري",
      subtitle: "أداتك الوحيدة لحماية ثروتك من انهيار العملة",
      description:
        "في زمن الحرب المالية، لا يكفي أن تملك أموالاً. يجب أن تملك الحكمة",
    },
    footer: {
      about: "عن هذه الأداة",
      aboutDesc:
        "مصنوعة بكل قلب من شخص فهم بالفعل معنى أن تحافظ على أموالك وحيداً في عالم يحاول فرقتك.",
      features: "المميزات",
      privacy: "الخصوصية",
      privacyDesc:
        "أموالك وأسرارك آمنة. كل البيانات تُخزن محلياً على جهازك فقط. لا نرسل شيء لأي خادم.",
      madeWith: "مصنوعة بـ ❤️ للمصريين اللي فاهمين | 2026",
      disclaimer:
        "هذه أداة تعليمية. استشر خبير مالي قبل اتخاذ قرارات استثمارية.",
    },
    calculator: {
      title: "حساب الثروة الحقيقية",
      subtitle: "أدخل أصولك بالعملة المختلفة وسنحسبها بالقيمة الحقيقية",
      cashLabel: "النقد - الجنيه المصري (EGP)",
      goldLabel: "الذهب (جرام) 🏅",
      foreignLabel: "العملات الصعبة - دولار أمريكي (USD) 💵",
      displayCurrency: "اعرض القيمة بـ:",
      totalWealth: "إجمالي ثروتك الحقيقية:",
      insight:
        "💡 الفرق الحقيقي: اعرف قيمة أصولك بالدولار. عندما ينخفض الجنيه من 30 إلى 54، الرقم لا يعكس الحقيقة. هذه الأداة تريك القيمة الفعلية لثروتك.",
    },
    pension: {
      title: "حماية المعاش - خطة أمان للمتقاعدين",
      subtitle: "أدخل معاشك الشهري ودعنا نساعدك على تقسيمه بحكمة",
      pensionLabel: "معاشك الشهري (بالجنيه المصري)",
      pensionPlaceholder: "أدخل مبلغ معاشك",
      pensionNote:
        "هذه النسب مقترحة: 30% ذهب، 20% عملات صعبة، 50% مصاريف يومية",
      gold: "الذهب",
      goldPercent: "30% من معاشك",
      hardCurrency: "العملات الصعبة",
      hardCurrencyPercent: "20% من معاشك",
      dailyExpenses: "مصاريف يومية",
      dailyExpensesPercent: "50% من معاشك",
      toggleDetails: "اعرض / إخفاء التفاصيل بالعملات الأخرى",
      adviceTitle: "💡 نصيحة حكيمة:",
      advice:
        "احفظ 30% من معاشك في ذهب (أسهل وأرخص من شراء ذهب عيار، ابدأ بحتى شنطة ذهب صغيرة). احفظ 20% في دولار لأن الجنيه بينخفض. استخدم الـ 50% المتبقية لعيشتك اليومية.",
      enterAmount: "أدخل مبلغ معاشك لنبدأ 👆",
    },
    simulator: {
      title: "محاكاة الثروة: من 2022 إلى الآن",
      subtitle: "هذا ما كان سيحدث لأموالك لو اتخذت قرارات مختلفة",
      inputLabel: "كم كان معك سنة 2022؟ (بالجنيه المصري)",
      inputPlaceholder: "أدخل المبلغ",
      realityCheck: "🚨 صدمة الحقيقة:",
      realityCheckText: "لو تركت",
      realityCheckText2: "جنيه في حسابك الجاري (بدون أي عائد)...",
      realityCheckResult: "قيمتها الحقيقية انخفضت إلى",
      realityCheckNote: "فقدت",
      realityCheckNote2: "% من قوتك الشرائية 📉",
      path1Title: "المسار 1: حساب عادي",
      path1Desc: "(بدون فائدة - ترك الفلوس تاركة في البيت)",
      path1Lost: "خسرت",
      path2Title: "المسار 2: شهادات الإيداع",
      path2Desc: "(فائدة ~27% سنوياً - أفضل من الحساب)",
      path2Gained: "كسبت",
      path3Title: "المسار 3: الذهب و الأصول",
      path3Desc: "(عائد ~6% سنوياً - لكن أكثر أماناً)",
      path3Gained: "كسبت",
      comparisonTitle: "🎯 النتيجة النهائية:",
      loserPath: "المسار الخاسر:",
      middlePath: "المسار الوسط:",
      middlePathNote: "الفارق:",
      safePath: "المسار الآمن:",
      safePathNote: "الفارق من الخاسر:",
      callToAction: "⚡ اللحظة الحاسمة:",
      callToActionText:
        "أنت الآن تعرف الفرق. أموالك لا تنتظر. كل يوم تترك فيه أموالك بدون حماية، تفقد قيمة شرائية.",
      callToActionQuestion:
        "السؤال ليس 'هل يجب أن أتحرك؟' السؤال هو 'لماذا لم أتحرك بعد؟'",
    },
    common: {
      egp: "EGP",
      usd: "USD",
      gold: "GOLD",
    },
  },
};

export const useTranslation = (lang: Language) => translations[lang];
