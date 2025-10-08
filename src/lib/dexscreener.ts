export type TokenRow = {
  id: string;
  symbol: string;
  name: string;
  priceUsd: number | null;
  volume24h: number;
  mcapLike: number | null;
  logo?: string | null;
};

export async function fetchWorldTopTokens(): Promise<TokenRow[]> {
  try {
    const res = await fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=volume_desc&per_page=15&page=1&sparkline=false"
    );

    if (!res.ok) {
      console.error("❌ CoinGecko error:", res.statusText);
      return [];
    }

    const data = await res.json();

    const rows: TokenRow[] = data.map((c: any) => ({
      id: c.id,
      symbol: c.symbol.toUpperCase(),
      name: c.name,
      priceUsd: c.current_price,
      volume24h: c.total_volume,
      mcapLike: c.market_cap,
      logo: c.image,
    }));

    console.log(`✅ Tokens cargados desde CoinGecko: ${rows.length}`);
    return rows;
  } catch (err) {
    console.error("❌ Error en fetchWorldTopTokens:", err);
    return [];
  }
}
