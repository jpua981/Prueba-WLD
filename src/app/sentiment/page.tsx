"use client";

import { useEffect, useState } from "react";

interface TokenSentiment {
  symbol: string;
  name: string;
  bullish: number;
  bearish: number;
  total: number;
}

export default function SentimentPage() {
  const [tokens, setTokens] = useState<TokenSentiment[]>([]);

  useEffect(() => {
    // 🔹 Simulamos tokens con votos iniciales (puedes conectar luego a API o DB)
    setTokens([
      { symbol: "WLD", name: "Worldcoin", bullish: 58, bearish: 42, total: 100 },
      { symbol: "USDT", name: "Tether USD", bullish: 51, bearish: 49, total: 100 },
      { symbol: "ETH", name: "Ethereum", bullish: 65, bearish: 35, total: 100 },
      { symbol: "BTC", name: "Bitcoin", bullish: 72, bearish: 28, total: 100 },
    ]);
  }, []);

  const handleVote = (symbol: string, type: "bullish" | "bearish") => {
    setTokens((prev) =>
      prev.map((t) => {
        if (t.symbol !== symbol) return t;

        const updated = { ...t };
        if (type === "bullish") updated.bullish += 1;
        else updated.bearish += 1;

        updated.total += 1;
        return updated;
      })
    );
  };

  return (
    <main className="flex flex-col items-center min-h-screen bg-black text-white p-6">
      <h1 className="text-xl font-bold mb-6">📊 Sentimiento del Mercado</h1>

      <div className="w-full max-w-md space-y-4">
        {tokens.map((t) => {
          const bullPercent = ((t.bullish / t.total) * 100).toFixed(1);
          const bearPercent = ((t.bearish / t.total) * 100).toFixed(1);

          return (
            <div
              key={t.symbol}
              className="bg-zinc-900/70 rounded-2xl p-4 shadow border border-zinc-800"
            >
              <div className="flex justify-between items-center mb-3">
                <div>
                  <div className="font-semibold text-lg">{t.symbol}</div>
                  <div className="text-xs text-zinc-400">{t.name}</div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleVote(t.symbol, "bullish")}
                    className="bg-emerald-600 hover:bg-emerald-700 px-3 py-1 rounded-lg text-xs font-semibold"
                  >
                    📈 Alcista
                  </button>
                  <button
                    onClick={() => handleVote(t.symbol, "bearish")}
                    className="bg-rose-600 hover:bg-rose-700 px-3 py-1 rounded-lg text-xs font-semibold"
                  >
                    📉 Bajista
                  </button>
                </div>
              </div>

              <div className="text-xs text-zinc-400 mb-1">
                {t.total} votos totales
              </div>

              {/* Barra de sentimiento */}
              <div className="flex w-full h-3 bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="bg-emerald-500 h-full"
                  style={{ width: `${bullPercent}%` }}
                ></div>
                <div
                  className="bg-rose-500 h-full"
                  style={{ width: `${bearPercent}%` }}
                ></div>
              </div>

              <div className="flex justify-between text-xs mt-1">
                <span className="text-emerald-400">{bullPercent}% Alcista</span>
                <span className="text-rose-400">{bearPercent}% Bajista</span>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
