import React, { useEffect, useState, useRef } from "react";
import { fetchTickers, fetchBTCChart, COINS } from "../services/api";
import { Ticker, BTCPricePoint } from "../types/crypto";
import CryptoCard from "../components/CryptoCard";
import BTCChart from "../components/BTCChart";
import Header from "../components/Header";

export default function CryptoDashboard() {
  const [tickers, setTickers] = useState<Ticker[] | null>(null);
  const [btcPrices, setBtcPrices] = useState<BTCPricePoint[]>([]);
  const [loading, setLoading] = useState(true);
  const intervalRef = useRef<number | null>(null);

  const loadAll = async () => {
    try {
      setLoading(true);
      const [t, chart] = await Promise.all([
        fetchTickers(),
        fetchBTCChart(Date.now() - 6 * 60 * 60 * 1000, Date.now()),
      ]);
      setTickers(t);
      setBtcPrices(chart);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
    intervalRef.current = window.setInterval(() => {
      fetchTickers()
        .then((t) => setTickers(t))
        .catch((e) => console.error(e));
    }, 30_000);

    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <div className="min-h-screen mb-2 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* Header */}
      <Header />

      {/* Content */}
      <main className="p-6 max-w-7xl mx-auto">
        {/* Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          {COINS.map((c) => (
            <CryptoCard
              key={c.id}
              coin={c}
              ticker={tickers?.find((t) => t.id === c.id)}
            />
          ))}
        </div>

        {/* Bitcoin Chart */}
        <BTCChart data={btcPrices} loading={loading} />
      </main>
    </div>
  );
}
