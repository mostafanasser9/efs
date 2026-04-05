import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/shared/context/LanguageContext";
import { ThemeProvider } from "@/shared/context/ThemeContext";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import { TooltipProvider } from "@/shared/components/ui/tooltip";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WealthGuard - Protect Your Wealth From Inflation & Currency Collapse",
  description:
    "Understand your real wealth, track market data, and design financial protection strategies for the Egyptian market. احم ثروتك من التضخم والانهيار الاقتصادي",
  keywords: [
    "wealth protection",
    "exchange rates",
    "gold prices",
    "financial planning",
    "Egypt",
    "EGP",
    "USD",
    "inflation",
    "currency",
    "حماية الثروة",
    "أسعار الصرف",
    "أسعار الذهب",
    "مصر",
  ],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "WealthGuard",
  },
  formatDetection: {
    telephone: false,
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://wealthguard.vercel.app"
  ),
  openGraph: {
    title: "WealthGuard - Asset Protection Platform",
    description:
      "Protect your wealth from inflation and economic collapse with real-time market data and financial calculators.",
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_APP_URL || "https://wealthguard.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "WealthGuard - Asset Protection Platform",
    description: "Protect your wealth from inflation and economic collapse.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-screen antialiased overflow-hidden dark`}
    >
      <body className="h-screen w-full bg-zinc-950 text-zinc-100 font-body overflow-hidden">
        <ThemeProvider>
          <LanguageProvider>
            <TooltipProvider>
              {children}
            </TooltipProvider>
          </LanguageProvider>
        </ThemeProvider>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
