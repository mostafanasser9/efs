import { getAllMarketData } from "@/lib/marketDataFetcher";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const marketData = await getAllMarketData();
    return NextResponse.json(marketData, {
      headers: {
        "Cache-Control": "public, s-maxage=600, stale-while-revalidate=1200",
      },
    });
  } catch (error) {
    console.error("Error fetching market data:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch market data",
        isagha: {
          gold: [
            {
              karat: 24,
              sell_egp: 8370,
              buy_egp: 7970,
              change_egp: -11.43,
              change_percentage: -0.14,
            },
          ],
          source: "Fallback",
        },
        exchangeRate: { usd_to_egp: 51.0, source: "CBE" },
      },
      { status: 200 }
    );
  }
}
