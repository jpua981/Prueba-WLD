import { NextResponse } from "next/server";
import { fetchWorldTopTokens } from "../../../lib/dexscreener"; // ✅ con llaves

export async function GET() {
  try {
    const rows = await fetchWorldTopTokens();
    return NextResponse.json({ rows });
  } catch (error) {
    console.error("⚠️ Error real al obtener tokens:", error);
    return NextResponse.json(
      { error: "No se pudieron obtener los tokens", details: String(error) },
      { status: 500 }
    );
  }
}
