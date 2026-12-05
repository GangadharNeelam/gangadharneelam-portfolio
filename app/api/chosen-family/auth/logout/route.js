import { NextResponse } from "next/server";
import { buildClearCookie } from "../../../../chosen-family/lib/vaultAuth";

export async function POST() {
  const response = NextResponse.json(
    { authenticated: false },
    { headers: { "Cache-Control": "no-store" } }
  );
  response.cookies.set(buildClearCookie());
  return response;
}
