import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { payload, nonce } = await req.json();
  const cookieNonce = cookies().get("siwe")?.value;
  if (!nonce || !cookieNonce || nonce !== cookieNonce) {
    return NextResponse.json({ status: "error", isValid: false, message: "Invalid nonce" }, { status: 400 });
  }
  // En prod, aquí llamas a la verificación real del Dev Portal / World.
  return NextResponse.json({ status: "success", isValid: true });
}
