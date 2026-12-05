import { NextResponse } from "next/server";
import { authenticateVaultUser } from "../../../../chosen-family/data/vaultProfiles";
import {
  buildSessionCookie,
  checkLoginRateLimit,
  clearFailedLogins,
  createSessionToken,
  getClientKey,
  recordFailedLogin,
} from "../../../../chosen-family/lib/vaultAuth";

export async function POST(request) {
  const clientKey = getClientKey(request);
  const limit = checkLoginRateLimit(clientKey);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: "Too many sign-in attempts. Please wait a few minutes and try again.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSec) },
      }
    );
  }

  try {
    const body = await request.json();
    const { username, passcode } = body || {};

    if (!username || !passcode) {
      return NextResponse.json(
        { error: "Please enter both your name and passcode." },
        { status: 400 }
      );
    }

    const profile = authenticateVaultUser(username, passcode);
    if (!profile) {
      recordFailedLogin(clientKey);
      return NextResponse.json(
        { error: "Invalid name or passcode. Please check and try again." },
        { status: 401 }
      );
    }

    clearFailedLogins(clientKey);
    const token = createSessionToken(profile.id);
    const response = NextResponse.json(
      { authenticated: true, profile },
      { headers: { "Cache-Control": "no-store" } }
    );
    response.cookies.set(buildSessionCookie(token));
    return response;
  } catch {
    return NextResponse.json(
      { error: "Unable to sign in right now. Please try again." },
      { status: 500 }
    );
  }
}
