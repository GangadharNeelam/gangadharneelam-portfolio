import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import fs from "fs/promises";
import path from "path";
import { PRIVATE_MEDIA_REGISTRY } from "../../../../chosen-family/data/vaultProfiles";
import {
  VAULT_COOKIE_NAME,
  verifySessionToken,
} from "../../../../chosen-family/lib/vaultAuth";

export async function GET(_request, context) {
  const { id } = await context.params;
  const cookieStore = await cookies();
  const token = cookieStore.get(VAULT_COOKIE_NAME)?.value;
  const userId = verifySessionToken(token);

  if (!userId) {
    return NextResponse.json(
      { error: "Authentication required." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const asset = PRIVATE_MEDIA_REGISTRY[id];
  if (!asset) {
    return NextResponse.json(
      { error: "Media not found." },
      { status: 404, headers: { "Cache-Control": "no-store" } }
    );
  }

  if (!asset.allowedUsers.includes(userId)) {
    return NextResponse.json(
      { error: "Forbidden." },
      { status: 403, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const filePath = path.join(
      process.cwd(),
      "private",
      "chosen-family",
      asset.fileName
    );
    const fileBuffer = await fs.readFile(filePath);
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": asset.contentType,
        "Cache-Control": "private, no-store, max-age=0",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to load media." },
      { status: 404, headers: { "Cache-Control": "no-store" } }
    );
  }
}
