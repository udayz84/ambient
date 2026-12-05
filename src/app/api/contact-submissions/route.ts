import { NextResponse, after } from "next/server";
import { sendSubmissionMail } from "@/lib/notify-mail";
import { addContactAndTag } from "@/lib/mailchimp";
import { validateBusinessEmail } from "@/lib/business-email";

/**
 * src/app/api/contact-submissions/route.ts
 * ----------------------------------------------------------------------------
 * Browser-facing endpoint that stores a Contact page form submission into
 * Strapi's `contact-form-details` collection.
 *
 * Flow:
 *   ContactForm / ContactMobile  --json-->  this route
 *   this route                   --json-->  Strapi POST /api/contact-form-details/submit
 *   this route                   -------->  Mailchimp (add contact + tag)
 *
 * Mirrors src/app/api/partner-inquiries/route.ts: input is validated here so
 * Strapi never receives junk, and the Strapi submit route has auth: false
 * (see cms/src/api/contact-form-detail/routes/submit.ts).
 * ----------------------------------------------------------------------------
 */

const STRAPI_URL = (
  process.env.STRAPI_URL ||
  process.env.NEXT_PUBLIC_STRAPI_URL ||
  "http://localhost:1338"
).replace(/\/$/, "");

const TRACKS = new Set(["sales", "developer", "media"]);

const recentContactSubmissions = new Map<string, number>();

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

  // Honeypot spam protection
  if (body.website_hp) {
    return NextResponse.json({ ok: true });
  }

  const requestId = crypto.randomUUID();

  let fields: Record<string, string> = {};
  if (body.fields && typeof body.fields === "object" && !Array.isArray(body.fields)) {
    fields = Object.fromEntries(
      Object.entries(body.fields as Record<string, unknown>)
        .slice(0, 20)
        .map(([k, v]) => [String(k).slice(0, 100), String(v ?? "").slice(0, 500)])
    );
  }

  const isModelZoo = fields.Source === "Model Zoo request";


  const track = String(body.track ?? "sales");
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim().slice(0, 5000);
  const subscribed = body.subscribed === true;

  if (!TRACKS.has(track)) {
    return bad("Invalid contact track.");
  }
  const emailValidation = validateBusinessEmail(email);
  if (!emailValidation.valid) {
    return bad(emailValidation.error!);
  }

  // Deduplicate rapid repeat submissions within 30 seconds
  const dedupKey = `${email.toLowerCase()}:${track}:${message.slice(0, 50)}`;
  const now = Date.now();
  const lastTime = recentContactSubmissions.get(dedupKey);
  if (lastTime && now - lastTime < 30_000) {
    return NextResponse.json({ ok: true, deduplicated: true });
  }
  recentContactSubmissions.set(dedupKey, now);
  if (recentContactSubmissions.size > 500) {
    for (const [k, time] of recentContactSubmissions.entries()) {
      if (now - time > 60_000) recentContactSubmissions.delete(k);
    }
  }

  const data = {
    track,
    email,
    fields,
    message,
    subscribed,
  };

  // Determine Mailchimp form key from track and source field
  const mailchimpFormKey = isModelZoo ? "model-zoo-request" : `contact-${track}`;
  const TRACK_LABEL_MAP: Record<string, string> = {
    sales: "Contact Us — Sales & Enterprise Inquiry",
    developer: "Contact Us — Developer & Engineering Support",
    media: "Contact Us — Media & Press Inquiry",
  };
  const formName = isModelZoo
    ? "Model Zoo — Custom Model Request"
    : TRACK_LABEL_MAP[track] ?? `Contact Us (${track})`;
  const refererHeader = req.headers.get("referer");
  let sourcePage: string | undefined;
  if (refererHeader) {
    try {
      sourcePage = new URL(refererHeader).pathname || undefined;
    } catch {
      sourcePage = undefined;
    }
  }
  const mailPayload = {
    formName,
    formKey: mailchimpFormKey,
    replyTo: email,
    requestId,
    fields: [
      { label: "Track", value: track },
      { label: "Email", value: email },
      { label: "Message", value: message },
      ...Object.entries(fields).map(([k, v]) => ({ label: k, value: v })),
    ],
    meta: [
      { label: "Subscribed to updates", value: subscribed ? "Yes" : "No" },
      ...(sourcePage ? [{ label: "Submitted From Page", value: sourcePage }] : []),
      { label: "Form Key", value: mailchimpFormKey },
    ],
  };

  const firstName = (fields["First Name"] || fields["First name"] || fields["Name"] || "").trim() || undefined;
  const lastName = (fields["Last Name"] || fields["Last name"] || "").trim() || undefined;
  const company = (fields["Company"] || fields["Company Name"] || "").trim() || undefined;
  const phone = (fields["Phone"] || fields["Phone Number"] || fields["Phone number"] || "").trim() || undefined;

  try {
    const res = await fetch(`${STRAPI_URL}/api/contact-form-details/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data }),
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      console.log("[contact-submission] Strapi unavailable — logged submission:", JSON.stringify(data));
    }

    await sendSubmissionMail(mailPayload);

    // Sync to Mailchimp (fire-and-forget — never blocks the response)
    after(() => {
      addContactAndTag(
        { email, firstName, lastName, company, phone },
        mailchimpFormKey,
        subscribed,
      ).catch(() => { /* logged inside addContactAndTag */ });

      const referer = req.headers.get("referer") || "";
      if (referer.includes("CES-2027") || referer.includes("electronica-munich-2026") || isModelZoo) {
        fetch(`${STRAPI_URL}/api/electronica-leads/submit`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            data: {
              email,
              firstName,
              lastName,
              company,
              phone,
              formKey: isModelZoo ? "upcoming-model-zoo" : `contact-${track}`,
              details: message || fields["What are the applications are you looking for?"] || undefined,
              tags: ["electronica-2026", isModelZoo ? "model-zoo" : `contact-${track}`],
              sourceUrl: "/CES-2027",
              subscribed,
            },
          }),
          signal: AbortSignal.timeout(5000),
        }).catch((err) => {
          console.error("[contact-submission-strapi-lead] error:", err);
        });
      }
    });

    return NextResponse.json({ ok: true });
  } catch {
    console.log("[contact-submission] Strapi unreachable — logged submission:", JSON.stringify(data));

    await sendSubmissionMail(mailPayload);

    // Sync to Mailchimp (fire-and-forget — never blocks the response)
    after(() => {
      addContactAndTag(
        { email, firstName, lastName, company, phone },
        mailchimpFormKey,
        subscribed,
      ).catch(() => { /* logged inside addContactAndTag */ });

      const referer = req.headers.get("referer") || "";
      if (referer.includes("CES-2027") || referer.includes("electronica-munich-2026") || isModelZoo) {
        fetch(`${STRAPI_URL}/api/electronica-leads/submit`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            data: {
              email,
              firstName,
              lastName,
              company,
              phone,
              formKey: isModelZoo ? "upcoming-model-zoo" : `contact-${track}`,
              details: message || fields["What are the applications are you looking for?"] || undefined,
              tags: ["electronica-2026", isModelZoo ? "model-zoo" : `contact-${track}`],
              sourceUrl: "/CES-2027",
              subscribed,
            },
          }),
          signal: AbortSignal.timeout(5000),
        }).catch((err) => {
          console.error("[contact-submission-strapi-lead] error:", err);
        });
      }
    });

    return NextResponse.json({ ok: true });
  }
}
