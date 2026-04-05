import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/shared/context/LanguageContext";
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
  openGraph: {
    title: "WealthGuard - Asset Protection Platform",
    description:
      "Protect your wealth from inflation and economic collapse with real-time market data and financial calculators.",
    type: "website",
    locale: "en_US",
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
      className={`${geistSans.variable} ${geistMono.variable} h-screen antialiased overflow-hidden`}
    >
      <body className="h-screen w-full bg-zinc-950 text-zinc-100 font-body overflow-hidden">
        <LanguageProvider>
          <TooltipProvider>
            <div className="flex flex-col lg:grid lg:grid-cols-[280px_1fr] h-screen w-full transition-all duration-300 ease-in-out">
              {children}
            </div>
          </TooltipProvider>
        </LanguageProvider>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
