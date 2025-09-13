import { Ticker, BTCPricePoint } from "../types/crypto";

const COINS = [
  { id: "bitcoin", symbol: "BTC", name: "Bitcoin" },
  { id: "ethereum", symbol: "ETH", name: "Ethereum" },
  { id: "dogecoin", symbol: "DOGE", name: "Dogecoin" },
];

export async function fetchTickers(): Promise<Ticker[]> {
  const ids = COINS.map((c) => c.id).join(",");
  const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${ids}&order=market_cap_desc&per_page=100&page=1&sparkline=false&price_change_percentage=24h`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch tickers");
  return res.json();
}

export async function fetchBTCChart(
  fromMs: number,
  toMs: number
): Promise<BTCPricePoint[]> {
  const from = Math.floor(fromMs / 1000);
  const to = Math.floor(toMs / 1000);
  const url = `https://api.coingecko.com/api/v3/coins/bitcoin/market_chart/range?vs_currency=usd&from=${from}&to=${to}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch BTC chart");
  const data = await res.json();
  return data.prices;
}

export { COINS };
