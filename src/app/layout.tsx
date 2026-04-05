import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Financial Shield | الدرع المالي - Protect Your Wealth",
  description:
    "Calculate real wealth, plan your pension, and understand financial markets in Egypt. احسب ثروتك الحقيقية وخطط لمستقبلك المالي",
  keywords: [
    "wealth tracker",
    "exchange rates",
    "gold prices",
    "financial planning",
    "Egypt",
    "EGP",
    "USD",
    "كاشف الثروة",
    "أسعار الصرف",
    "أسعار الذهب",
    "التخطيط المالي",
    "مصر",
  ],
  openGraph: {
    title: "Financial Shield - حماية ثروتك",
    description:
      "Know your real wealth in a world of currency collapse. اعرف قيمة أموالك الحقيقية",
    type: "website",
    locale: "ar_EG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
