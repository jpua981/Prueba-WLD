import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id") ?? "wld";

  // 🔹 Simulación temporal (luego conectamos con DexScreener)
  const mockData = {
    id,
    symbol: id.toUpperCase(),
    name: id.toUpperCase() === "WLD" ? "Worldcoin" : id.toUpperCase(),
    priceUsd: 2.38,
    change24h: Math.random() * 10 - 5, // entre -5% y +5%
    volume24h: 1200000,
    history: Array.from({ length: 30 }, () => 2.3 + Math.random() * 0.1),
  };

  return NextResponse.json(mockData);
}
