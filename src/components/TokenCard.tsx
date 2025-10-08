"use client";

import Link from "next/link";
import Image from "next/image";
import { tokenLogoOrLetter } from "@/lib/token-logos";

export type TokenCardProps = {
  symbol: string;
  name: string;
  priceUsd: number | null;
  volume24h: number;
  mcapLike: number | null;
  logo?: string | null;
  id: string;
};

export default function TokenCard(p: TokenCardProps) {
  const positive = (p.priceUsd ?? 0) >= 0;

  return (
    <Link href={`/token/${p.id}`} className="block">
      <div className="flex items-center justify-between rounded-2xl bg-zinc-900/70 p-3 shadow hover:bg-zinc-800 transition">
        <div className="flex items-center gap-3">
          {/* Logo del token */}
          <div className="size-9 overflow-hidden rounded-full bg-zinc-800">
            <img
              src={tokenLogoOrLetter(p.logo, p.symbol)}
              alt={p.symbol}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Nombre y símbolo */}
          <div>
            <div className="text-sm font-semibold">{p.symbol}</div>
            <div
              className={`text-xs ${positive ? "text-emerald-400" : "text-rose-400"}`}
            >
              Vol 24h: ${p.volume24h.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Precio y capitalización */}
        <div className="text-right">
          <div className="text-sm font-semibold">
            {p.priceUsd == null ? "-" : `$${p.priceUsd.toLocaleString(undefined, { maximumFractionDigits: 6 })}`}
          </div>
          <div className="text-[11px] text-zinc-400">
            Cap (FDV):{" "}
            {p.mcapLike == null
              ? "-"
              : `$${Math.round(p.mcapLike).toLocaleString()}`}
          </div>
        </div>
      </div>
    </Link>
  );
}
