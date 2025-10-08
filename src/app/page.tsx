import TokenCard from "@/components/TokenCard";
import Tabs from "@/components/Tabs";

async function getRows() {
  const baseUrl =
    process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000";

  const res = await fetch(`${baseUrl}/api/top-tokens`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) return [];
  const { rows } = await res.json();
  return rows;
}

export default async function HomePage() {
  const rows = await getRows();
  return (
    <main className="p-4 space-y-4">
      <h1 className="text-xl font-bold text-center">Top 15 (World Chain)</h1>
      {rows.length > 0 ? (
        rows.map((r, i) => <TokenCard key={r.address || i} {...r} />)
      ) : (
        <p className="text-center text-sm text-gray-400">
          Cargando datos o sin resultados disponibles...
        </p>
      )}
    </main>
  );
}
