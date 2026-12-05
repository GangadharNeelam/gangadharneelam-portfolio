import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getVaultProfileById } from "../../../../chosen-family/data/vaultProfiles";
import {
  VAULT_COOKIE_NAME,
  verifySessionToken,
} from "../../../../chosen-family/lib/vaultAuth";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(VAULT_COOKIE_NAME)?.value;
  const userId = verifySessionToken(token);

  if (!userId) {
    return NextResponse.json(
      { authenticated: false, profile: null },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  const profile = getVaultProfileById(userId);
  if (!profile) {
    return NextResponse.json(
      { authenticated: false, profile: null },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  return NextResponse.json(
    { authenticated: true, profile },
    { headers: { "Cache-Control": "no-store" } }
  );
}
