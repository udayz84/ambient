import { NextResponse } from "next/server";
import { validateBusinessEmail, isValidEmailFormat } from "@/lib/business-email";
import { sendDownloadLinkEmail } from "@/lib/notify-mail";

/**
 * POST /api/email-download-link
 * Emails the Model Zoo download link to a visitor who already submitted the
 * panel form (1.55 GB is impractical to re-download on every device).
 *
 * Body: { email }
 *
 * The download link lives HERE, server-side — the client only submits an
 * email address, so the route can never be used to email arbitrary URLs.
 */

const bad = (error: string, status = 400) =>
  NextResponse.json({ ok: false, error }, { status });

// Server-side allow-list: the client picks a file key, the route supplies the
// URL — it can never be used to email arbitrary links.
const DOWNLOADS: Record<string, { fileName: string; fileSize: string; fileOs: string; link: string }> = {
  "model-zoo": {
    fileName: "Model_Forge_1.0.0.zip",
    fileSize: "1.55 GB",
    fileOs: "Windows installer",
    link: "https://ambientwebasset.blob.core.windows.net/website-assets/Model_Forge_1.0.0.zip",
  },
  // Same archive today — kept as a distinct key so the SDK flow's email copy
  // (and any future separate SDK file) stays independent.
  sdk: {
    fileName: "Model_Forge_1.0.0.zip",
    fileSize: "1.55 GB",
    fileOs: "Windows installer",
    link: "https://ambientwebasset.blob.core.windows.net/website-assets/Model_Forge_1.0.0.zip",
  },
};

// Dedupe identical link requests per email within 60 seconds.
const recentRequests = new Map<string, number>();

export async function POST(req: Request): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return bad("Expected a JSON body.", 400);
  }

  const email = String(body.email ?? "").trim();
  const file = String(body.file ?? "model-zoo").trim();
  const download = DOWNLOADS[file] ?? DOWNLOADS["model-zoo"];
  // Business-email rule (the gate form already enforces this — keep the
  // server-side check identical so the route can't be abused directly).
  const emailValidation = validateBusinessEmail(email);
  if (!emailValidation.valid) {
    return bad(emailValidation.error!);
  }

  const dedupeKey = email.toLowerCase();
  const now = Date.now();
  const lastTime = recentRequests.get(dedupeKey);
  if (lastTime && now - lastTime < 60_000) {
    return NextResponse.json({ ok: true, deduplicated: true });
  }
  recentRequests.set(dedupeKey, now);
  if (recentRequests.size > 500) {
    for (const [k, t] of recentRequests.entries()) {
      if (now - t > 120_000) recentRequests.delete(k);
    }
  }

  const result = await sendDownloadLinkEmail({
    email,
    fileName: download.fileName,
    fileSize: download.fileSize,
    fileOs: download.fileOs,
    link: download.link,
  });

  // When SMTP is not configured (local dev) the helper no-ops and we still
  // report success so the UI flow isn't broken in non-production environments.
  return NextResponse.json({ ok: true, emailed: result.sent });
}
