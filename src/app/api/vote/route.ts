import { NextRequest, NextResponse } from "next/server";

const daily = new Map<string, { up: number; down: number }>(); // key = token+date
export async function POST(req: NextRequest) {
  const { token, dir, proof, action_id } = await req.json();

  // 1) Verifica prueba en backend contra /api/v2/verify/{app_id} (World ID).
  // (ver ejemplos de verificación en los docs: manejar success/error):contentReference[oaicite:35]{index=35}

  // 2) Si ok: guarda voto
  const date = action_id.split("harbinger-vote-")[1] ?? "nodate";
  const key = `${token}:${date}`;
  const cur = daily.get(key) ?? { up: 0, down: 0 };
  cur[dir === "up" ? "up" : "down"]++;
  daily.set(key, cur);
  return NextResponse.json({ ok: true, tally: cur });
}
