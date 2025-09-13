import { Ticker } from "../types/crypto";

type Props = {
  coin: { id: string; symbol: string; name: string };
  ticker?: Ticker;
};

export default function CryptoCard({ coin, ticker }: Props) {
  const price = ticker?.current_price ?? "—";
  const change = ticker?.price_change_percentage_24h ?? 0;
  const positive = typeof change === "number" && change >= 0;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 hover:shadow-xl transition">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-semibold">{coin.name}</h2>
        </div>
        <span className="text-sm uppercase text-gray-500">{coin.symbol}</span>
      </div>
      <div className="text-2xl font-bold mb-2">
        {typeof price === "number" ? `$${price.toLocaleString()}` : price}
      </div>
      <div
        className={`text-sm font-medium ${
          positive ? "text-green-600" : "text-red-600"
        }`}
      >
        {typeof change === "number" ? `${change.toFixed(2)}%` : "—"} (24h)
      </div>
    </div>
  );
}
