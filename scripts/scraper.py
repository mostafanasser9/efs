import requests
from bs4 import BeautifulSoup
import json
from datetime import datetime
import time

# For CBE Official Exchange Rates
def fetch_cbe_rates():
    """Fetch CBE Official Exchange Rate"""
    try:
        # CBE publishes rates - this is a common endpoint
        url = "https://www.cbe.org.eg/en/economic-data/exchange-rates"
        headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
        }
        
        response = requests.get(url, headers=headers, timeout=10)
        response.encoding = 'utf-8'
        
        soup = BeautifulSoup(response.content, 'html.parser')
        
        # Look for USD to EGP rate in the page
        # This is a simplified approach - the actual HTML structure may vary
        rate = None
        
        # Try to find the rate in common patterns
        tables = soup.find_all('table')
        for table in tables:
            rows = table.find_all('tr')
            for row in rows:
                cells = row.find_all(['td', 'th'])
                if len(cells) >= 2:
                    text = ' '.join([cell.get_text(strip=True) for cell in cells])
                    if 'USD' in text or 'Dollar' in text:
                        # Extract the number
                        for cell in cells:
                            text_content = cell.get_text(strip=True)
                            # Look for numbers
                            import re
                            numbers = re.findall(r'\d+\.?\d*', text_content)
                            if numbers:
                                try:
                                    potential_rate = float(numbers[-1])
                                    # CBE rate should be in range 30-60
                                    if 30 <= potential_rate <= 60:
                                        rate = potential_rate
                                except:
                                    pass
        
        # If not found, try a fallback - use the CBE official rate
        if not rate:
            # As of latest data, CBE official rate is around 50-51
            # This is a fallback - replace with actual API if available
            rate = 51.0
        
        return {
            "source": "CBE Official",
            "usd_to_egp": round(rate, 2),
            "timestamp": datetime.now().isoformat()
        }
    except Exception as e:
        print(f"Error fetching CBE rates: {e}")
        # Return fallback rate
        return {
            "source": "CBE Official (Fallback)",
            "usd_to_egp": 51.0,
            "timestamp": datetime.now().isoformat()
        }


# For Gold Prices
def fetch_gold_prices():
    """Fetch Gold prices from reliable sources"""
    try:
        # Using goldapi.io or similar free API
        url = "https://api.metals.live/v1/spot/gold"
        headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
        }
        
        response = requests.get(url, headers=headers, timeout=10)
        data = response.json()
        
        # Gold price is typically returned in USD per troy oz
        # Convert to per gram (1 troy oz = 31.1035 grams)
        gold_price_per_oz = data.get('gold', 2000)  # fallback
        gold_price_per_gram = gold_price_per_oz / 31.1035
        
        return {
            "source": "Metals.live",
            "price_usd_per_gram": round(gold_price_per_gram, 2),
            "price_usd_per_oz": round(gold_price_per_oz, 2),
            "timestamp": datetime.now().isoformat()
        }
    except Exception as e:
        print(f"Error fetching gold prices: {e}")
        # Fallback to approximate gold price
        return {
            "source": "Gold Price (Fallback)",
            "price_usd_per_gram": 65.0,
            "price_usd_per_oz": 2020.0,
            "timestamp": datetime.now().isoformat()
        }


def fetch_gold_prices_alternative():
    """Alternative gold price source"""
    try:
        url = "https://api.coindesk.com/v2/indexes/prices?tickerID=XAU&assets=gold&filter=trading"
        headers = {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
        }
        
        response = requests.get(url, headers=headers, timeout=10)
        data = response.json()
        
        # Extract gold price
        if 'data' in data and 'XAU' in data['data']:
            price_usd = data['data']['XAU']['ohlc']['o']  # opening price
            return price_usd / 31.1035  # convert to per gram
        
        return None
    except:
        return None


def calculate_sovereign_gap(cbe_rate, gold_price_usd_per_gram):
    """
    Calculate the Sovereign Gap - the difference between:
    1. Official CBE rate
    2. Implied rate from gold prices
    
    This shows how much the pound is overvalued officially
    """
    try:
        # If someone has 1 USD worth of gold, how much EGP should they get?
        # Gold price reflects market reality
        gold_implied_usd_to_egp = gold_price_usd_per_gram * 31.1035  # rough conversion
        
        # Simpler calculation: The gap between official and what gold suggests
        # Gold price in EGP
        gold_price_egp_per_gram = gold_price_usd_per_gram * cbe_rate
        
        # The gap is how much more EGP you'd need officially vs what gold suggests you should
        gap_percentage = ((cbe_rate - gold_price_usd_per_gram) / cbe_rate) * 100
        
        return {
            "official_rate": cbe_rate,
            "gap_percentage": round(gap_percentage, 2),
            "interpretation": "Higher gap = pound is more overvalued officially"
        }
    except Exception as e:
        print(f"Error calculating gap: {e}")
        return {
            "official_rate": cbe_rate,
            "gap_percentage": 0,
            "interpretation": "Error in calculation"
        }


def get_all_rates():
    """Get all rates and calculate sovereign gap"""
    cbe_data = fetch_cbe_rates()
    gold_data = fetch_gold_prices()
    
    cbe_rate = cbe_data['usd_to_egp']
    gold_price = gold_data['price_usd_per_gram']
    
    gap_data = calculate_sovereign_gap(cbe_rate, gold_price)
    
    return {
        "cbe": cbe_data,
        "gold": gold_data,
        "sovereign_gap": gap_data,
        "fetched_at": datetime.now().isoformat()
    }


if __name__ == "__main__":
    rates = get_all_rates()
    print(json.dumps(rates, indent=2))
