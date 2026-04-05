import axios from "axios";
import * as cheerio from "cheerio";

export interface ExchangeRateData {
  source: string;
  usd_to_egp: number;
  timestamp: string;
}

export interface GoldPriceData {
  source: string;
  price_usd_per_gram: number;
  price_usd_per_oz: number;
  timestamp: string;
}

export interface SovereignGap {
  official_rate: number;
  gap_percentage: number;
  interpretation: string;
}

// Cache to avoid too many requests
let cachedRates: {
  cbe?: ExchangeRateData;
  gold?: GoldPriceData;
  timestamp?: number;
} = {};

const CACHE_DURATION = 30 * 60 * 1000; // 30 minutes

export async function fetchCBERates(): Promise<ExchangeRateData> {
  try {
    // Check cache first
    if (
      cachedRates.cbe &&
      cachedRates.timestamp &&
      Date.now() - cachedRates.timestamp < CACHE_DURATION
    ) {
      return cachedRates.cbe;
    }

    // Try to fetch from CBE official website
    const response = await axios.get(
      "https://www.cbe.org.eg/en/economic-data/exchange-rates",
      {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        },
        timeout: 5000,
      }
    );

    const $ = cheerio.load(response.data);

    let rate = null;

    // Look for USD rate in tables
    $("table").each((_, table) => {
      const $table = $(table);
      $table.find("tr").each((_, row) => {
        const $row = $(row);
        const cells = $row.find("td, th");

        if (cells.length >= 2) {
          const text = cells.map((_, el) => $(el).text()).get().join(" ");

          if (text.includes("USD") || text.includes("Dollar")) {
            const numbers = text.match(/\d+\.?\d*/g);
            if (numbers) {
              const potential_rate = parseFloat(numbers[numbers.length - 1]);
              // CBE rate should be between 30-60
              if (potential_rate >= 30 && potential_rate <= 60) {
                rate = potential_rate;
              }
            }
          }
        }
      });
    });

    const rateData: ExchangeRateData = {
      source: "CBE Official",
      usd_to_egp: rate || 51.0,
      timestamp: new Date().toISOString(),
    };

    cachedRates.cbe = rateData;
    cachedRates.timestamp = Date.now();

    return rateData;
  } catch (error) {
    console.error("Error fetching CBE rates:", error);

    // Return fallback with cached value if available
    if (cachedRates.cbe) {
      return cachedRates.cbe;
    }

    return {
      source: "CBE Official (Fallback)",
      usd_to_egp: 51.0,
      timestamp: new Date().toISOString(),
    };
  }
}

export async function fetchGoldPrices(): Promise<GoldPriceData> {
  try {
    // Check cache first
    if (
      cachedRates.gold &&
      cachedRates.timestamp &&
      Date.now() - cachedRates.timestamp < CACHE_DURATION
    ) {
      return cachedRates.gold;
    }

    // Try primary source
    let goldData = await tryMetalsLiveAPI();

    if (!goldData) {
      goldData = await tryXauquoteAPI();
    }

    if (!goldData) {
      goldData = {
        source: "Gold Price (Fallback)",
        price_usd_per_gram: 65.0,
        price_usd_per_oz: 2020.0,
        timestamp: new Date().toISOString(),
      };
    }

    cachedRates.gold = goldData;
    cachedRates.timestamp = Date.now();

    return goldData;
  } catch (error) {
    console.error("Error fetching gold prices:", error);

    if (cachedRates.gold) {
      return cachedRates.gold;
    }

    return {
      source: "Gold Price (Fallback)",
      price_usd_per_gram: 65.0,
      price_usd_per_oz: 2020.0,
      timestamp: new Date().toISOString(),
    };
  }
}

async function tryMetalsLiveAPI(): Promise<GoldPriceData | null> {
  try {
    const response = await axios.get("https://api.metals.live/v1/spot/gold", {
      timeout: 5000,
    });

    if (response.data && response.data.gold) {
      const pricePerOz = response.data.gold;
      const pricePerGram = pricePerOz / 31.1035;

      return {
        source: "Metals.live",
        price_usd_per_gram: parseFloat(pricePerGram.toFixed(2)),
        price_usd_per_oz: parseFloat(pricePerOz.toFixed(2)),
        timestamp: new Date().toISOString(),
      };
    }
  } catch (error) {
    console.error("Metals.live API error:", error);
  }

  return null;
}

async function tryXauquoteAPI(): Promise<GoldPriceData | null> {
  try {
    const response = await axios.get(
      "https://xauusd.de/api/v2/xau-usd-quote.json",
      {
        timeout: 5000,
      }
    );

    if (response.data && response.data.xau) {
      const pricePerOz = parseFloat(response.data.xau);
      const pricePerGram = pricePerOz / 31.1035;

      return {
        source: "Xauquote",
        price_usd_per_gram: parseFloat(pricePerGram.toFixed(2)),
        price_usd_per_oz: parseFloat(pricePerOz.toFixed(2)),
        timestamp: new Date().toISOString(),
      };
    }
  } catch (error) {
    console.error("Xauquote API error:", error);
  }

  return null;
}

export function calculateSovereignGap(
  cbeRate: number,
  goldPricePerGram: number
): SovereignGap {
  try {
    // The gap shows how much the official rate differs from market reality
    // Higher gap = pound is more overvalued officially
    const gap_percentage = ((cbeRate - goldPricePerGram) / cbeRate) * 100;

    return {
      official_rate: cbeRate,
      gap_percentage: parseFloat(gap_percentage.toFixed(2)),
      interpretation:
        gap_percentage > 10
          ? "The pound is significantly overvalued officially compared to market reality 📊"
          : gap_percentage > 5
            ? "Moderate official overvaluation of the pound ⚠️"
            : "The pound is relatively close to market rates ✅",
    };
  } catch (error) {
    console.error("Error calculating gap:", error);
    return {
      official_rate: cbeRate,
      gap_percentage: 0,
      interpretation: "Unable to calculate",
    };
  }
}

export async function getAllRates() {
  const cbe = await fetchCBERates();
  const gold = await fetchGoldPrices();
  const sovereignGap = calculateSovereignGap(cbe.usd_to_egp, gold.price_usd_per_gram);

  return {
    cbe,
    gold,
    sovereign_gap: sovereignGap,
    fetched_at: new Date().toISOString(),
  };
}
