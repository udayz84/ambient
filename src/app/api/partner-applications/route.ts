import { NextResponse, after } from "next/server";
import { sendSubmissionMail } from "@/lib/notify-mail";
import { addContactAndTag } from "@/lib/mailchimp";
import { validateBusinessEmail } from "@/lib/business-email";

/**
 * src/app/api/partner-applications/route.ts
 * ----------------------------------------------------------------------------
 * Browser-facing endpoint that stores a Partners "Become a Partner"
 * application into Strapi's `partner-applications` collection
 * (partner-side ask — deliberately distinct from partner-inquiries).
 *
 * Flow:
 *   PartnersBecome  --json-->  this route
 *   this route      --json-->  Strapi POST /api/partner-applications/submit
 * ----------------------------------------------------------------------------
 */

const STRAPI_URL = (
  process.env.STRAPI_URL ||
  process.env.NEXT_PUBLIC_STRAPI_URL ||
  "http://localhost:1338"
).replace(/\/$/, "");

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

  // The form now submits First/Last name separately; keep `name` (one string)
  // for the Strapi schema, which has a single name attribute.
  const firstName = String(body.firstName ?? String(body.name ?? "")).trim();
  const lastName = String(body.lastName ?? "").trim();
  const name = [firstName, lastName].filter(Boolean).join(" ");
  const company = String(body.company ?? "").trim();
  const website = String(body.website ?? "").trim();
  const email = String(body.email ?? "").trim();
  const region = String(body.region ?? "").trim();
  const capabilities = Array.isArray(body.capabilities)
    ? body.capabilities.map((c) => String(c).trim()).filter(Boolean).slice(0, 10)
    : [];
  const experience = String(body.experience ?? "").trim();
  // Newsletter opt-in — Mailchimp marketing consent only (not stored in Strapi).
  const subscribed = body.subscribed === true;

  if (!name || !company) {
    return bad("First name, last name and company are required.");
  }
  const emailValidation = validateBusinessEmail(email);
  if (!emailValidation.valid) {
    return bad(emailValidation.error!);
  }
  if (!region) {
    return bad("Please select your region.");
  }
  if (capabilities.length === 0) {
    return bad("Please select at least one capability area.");
  }

  const data = {
    name,
    company,
    website,
    email,
    region,
    capabilities,
    experience,
  };


  const mailPayload = () => ({
    formName: "Partners Page — Partner Application (Become a Partner)",
    formKey: "partner-application",
    replyTo: email,
    fields: [
      { label: "Name", value: name },
      { label: "Company", value: company },
      { label: "Website", value: website },
      { label: "Email", value: email },
      { label: "Region", value: region },
      { label: "Capability areas", value: capabilities.join(", ") },
      { label: "Experience", value: experience },
    ],
    meta: [{ label: "Submitted From Page", value: "/partners" }],
  });

  try {
    const res = await fetch(`${STRAPI_URL}/api/partner-applications/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data }),
    });

    if (!res.ok) {
      console.log("[partner-application] Strapi unavailable — logged submission:", JSON.stringify(data));
    }

    await sendSubmissionMail(mailPayload());

    // Sync to Mailchimp — marketing consent follows the newsletter opt-in checkbox
    after(() => {
      addContactAndTag(
        { email, firstName: firstName || name, company },
        "partner-application",
        subscribed,
      ).catch(() => { /* logged inside addContactAndTag */ });
    });

    return NextResponse.json({ ok: true });
  } catch {
    console.log("[partner-application] Strapi unreachable — logged submission:", JSON.stringify(data));
    await sendSubmissionMail(mailPayload());

    // Sync to Mailchimp — marketing consent follows the newsletter opt-in checkbox
    after(() => {
      addContactAndTag(
        { email, firstName: firstName || name, company },
        "partner-application",
        subscribed,
      ).catch(() => { /* logged inside addContactAndTag */ });
    });

    return NextResponse.json({ ok: true });
  }
}
