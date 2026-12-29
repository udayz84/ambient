import { NextResponse, after } from "next/server";
import { sendSubmissionMail, type MailField } from "@/lib/notify-mail";

/** Recipients for /documents form & per-download notifications. */
const DOCUMENTS_RECIPIENTS = [
  "udayznanam@gmail.com",
  "rchowdhury@ambientscientific.ai",
];

function bad(error: string, status = 422) {
  return NextResponse.json({ ok: false, error }, { status });
}

function resolveDocumentLink(req: Request, rawUrl: string): string {
  if (/^https?:\/\//i.test(rawUrl)) return rawUrl;
  const proto = req.headers.get("x-forwarded-proto") || "https";
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  if (host) {
    const path = rawUrl.startsWith("/") ? rawUrl : `/${rawUrl}`;
    return `${proto}://${host}${path}`;
  }
  return rawUrl;
}

export async function POST(req: Request): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return bad("Expected a JSON body.", 400);
  }

  const documentTitle = String(body.documentTitle ?? "").trim();
  const documentUrl = String(body.documentUrl ?? "").trim();

  if (!documentTitle || !documentUrl) {
    return bad("Missing document details.");
  }

  const firstName = String(body.firstName ?? "").trim();
  const lastName = String(body.lastName ?? "").trim();
  const email = String(body.email ?? "").trim();
  const documentLink = resolveDocumentLink(req, documentUrl);

  const fields: MailField[] = [
    { label: "First Name", value: firstName || "Not provided" },
    { label: "Last Name", value: lastName || "Not provided" },
    { label: "Email", value: email || "Not provided" },
    { label: "Document Downloaded", value: documentTitle },
    { label: "Document Link", value: documentLink },
  ];

  after(async () => {
    await sendSubmissionMail({
      formName: `Document Download — ${documentTitle}`,
      fields,
      replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : undefined,
      to: DOCUMENTS_RECIPIENTS,
    }).catch((err) => {
      console.error("[documents-download-mail] error:", err);
    });
  });

  return NextResponse.json({ ok: true });
}
