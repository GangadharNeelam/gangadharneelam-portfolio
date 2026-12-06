import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import fs from "fs/promises";
import path from "path";
import { MEDIA_MIME_TYPES } from "../../../../chosen-family/data/vaultProfiles";
import {
  VAULT_COOKIE_NAME,
  verifySessionToken,
} from "../../../../chosen-family/lib/vaultAuth";

const VALID_USERS = new Set(["varma", "gayathri"]);

export async function GET(_request, context) {
  const { id } = await context.params;
  const cookieStore = await cookies();
  const token = cookieStore.get(VAULT_COOKIE_NAME)?.value;
  const userId = verifySessionToken(token);

  if (!userId || !VALID_USERS.has(userId)) {
    return NextResponse.json(
      { error: "Authentication required." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  let decodedName = "";
  try {
    decodedName = decodeURIComponent(String(id || ""));
  } catch {
    return NextResponse.json(
      { error: "Invalid media identifier." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  // Strict path-traversal guard: single filename segment + allowed image extension only
  const safeName = path.basename(decodedName);
  if (
    !safeName ||
    safeName !== decodedName ||
    safeName.includes("..") ||
    safeName.includes("/") ||
    safeName.includes("\\") ||
    safeName.includes("\0")
  ) {
    return NextResponse.json(
      { error: "Forbidden." },
      { status: 403, headers: { "Cache-Control": "no-store" } }
    );
  }

  const ext = path.extname(safeName).toLowerCase();
  const contentType = MEDIA_MIME_TYPES[ext];
  if (!contentType) {
    return NextResponse.json(
      { error: "Unsupported media type." },
      { status: 404, headers: { "Cache-Control": "no-store" } }
    );
  }

  // Strictly scoped to the signed-in member's own private folder
  const userRoot = path.resolve(
    process.cwd(),
    "private",
    "chosen-family",
    userId
  );
  const filePath = path.resolve(userRoot, safeName);
  if (!filePath.startsWith(userRoot + path.sep)) {
    return NextResponse.json(
      { error: "Forbidden." },
      { status: 403, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const fileBuffer = await fs.readFile(filePath);
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "private, no-store, max-age=0",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Media not found." },
      { status: 404, headers: { "Cache-Control": "no-store" } }
    );
  }
}
