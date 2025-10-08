"use client";

import { useEffect, useState } from "react";
import { getNativeBalance } from "@/lib/worldClient";
import { getUserWallet } from "@/lib/walletContext";

export default function PortfolioPage() {
  const [address, setAddress] = useState<`0x${string}` | null>(null);
  const [balance, setBalance] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadWallet() {
      try {
        const addr = await getUserWallet();
        if (addr) {
          setAddress(addr);
          const bal = await getNativeBalance(addr);
          setBalance(bal);
        }
      } catch (error) {
        console.error("⚠️ Error al cargar cartera:", error);
      } finally {
        setLoading(false);
      }
    }

    loadWallet();
  }, []);

  return (
    <main className="p-4 space-y-4">
      <h1 className="text-xl font-bold text-center">💼 Mi Cartera</h1>

      {address && (
        <div className="bg-zinc-900/60 rounded-xl p-4 text-sm text-gray-300 break-all">
          <span className="font-semibold text-white">Dirección:</span>{" "}
          {address}
        </div>
      )}

      {loading ? (
        <p className="text-center text-gray-400">Cargando balances...</p>
      ) : (
        <div className="bg-zinc-900 rounded-xl p-4 flex flex-col gap-2">
          <div className="flex justify-between">
            <span>WLD (Worldcoin)</span>
            <span className="font-semibold text-white">
              {balance?.toFixed(6) ?? "0.000000"} WLD
            </span>
          </div>
        </div>
      )}
    </main>
  );
}
