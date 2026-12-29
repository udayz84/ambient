import { NextResponse, after } from "next/server";
import { sendSubmissionMail, type MailField } from "@/lib/notify-mail";

/** Test recipient for /documents form & per-download notifications. */
const DOCUMENTS_TEST_RECIPIENTS = ["udayznanam@gmail.com"];

function bad(error: string, status = 422) {
  return NextResponse.json({ ok: false, error }, { status });
}

export async function POST(req: Request): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return bad("Expected a JSON body.", 400);
  }

  const documentTitle = String(body.documentTitle ?? "").trim();
  const documentFormat = String(body.documentFormat ?? "").trim();
  const documentCategory = String(body.documentCategory ?? "").trim();
  const documentSize = String(body.documentSize ?? "").trim();
  const documentUrl = String(body.documentUrl ?? "").trim();

  if (!documentTitle || !documentUrl) {
    return bad("Missing document details.");
  }

  const firstName = String(body.firstName ?? "").trim();
  const lastName = String(body.lastName ?? "").trim();
  const fullName = [firstName, lastName].filter(Boolean).join(" ").trim();
  const email = String(body.email ?? "").trim();
  const company = String(body.company ?? "").trim();
  const notes = String(body.notes ?? "").trim();
  const downloadedAt = new Date().toISOString();

  const fields: MailField[] = [
    { label: "User Name", value: fullName || "Not provided (form dismissed)" },
    { label: "First Name", value: firstName || "Not provided" },
    { label: "Last Name", value: lastName || "Not provided" },
    { label: "Company Email", value: email || "Not provided" },
    { label: "Company Name", value: company || "Not provided" },
    ...(notes ? [{ label: "Form Notes", value: notes }] : []),
    { label: "Document Downloaded", value: documentTitle },
    { label: "Format", value: documentFormat || "Unknown" },
    ...(documentCategory ? [{ label: "Category", value: documentCategory }] : []),
    ...(documentSize ? [{ label: "File Size", value: documentSize }] : []),
    { label: "Document Path / URL", value: documentUrl },
    { label: "Downloaded At (UTC)", value: downloadedAt },
  ];

  after(async () => {
    await sendSubmissionMail({
      formName: `Document Download — ${documentTitle}`,
      fields,
      replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : undefined,
      to: DOCUMENTS_TEST_RECIPIENTS,
    }).catch((err) => {
      console.error("[documents-download-mail] error:", err);
    });
  });

  return NextResponse.json({ ok: true });
}
