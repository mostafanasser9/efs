import { getAllRates } from "@/lib/dataFetcher";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const rates = await getAllRates();
    return NextResponse.json(rates, {
      headers: {
        "Cache-Control": "public, s-maxage=600, stale-while-revalidate=1200",
      },
    });
  } catch (error) {
    console.error("Error fetching rates:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch rates",
        cbe: { source: "Fallback", usd_to_egp: 51.0 },
        gold: { source: "Fallback", price_usd_per_gram: 65.0, price_usd_per_oz: 2020 },
      },
      { status: 200 }
    );
  }
}
