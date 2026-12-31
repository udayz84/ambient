import { NextResponse, after } from "next/server";
import { addContactAndTag } from "@/lib/mailchimp";
import { sendSubmissionMail, type MailField } from "@/lib/notify-mail";
import { validateBusinessEmail, isValidEmailFormat } from "@/lib/business-email";

/**
 * src/app/api/newsletter/route.ts
 * ----------------------------------------------------------------------------
 * Browser-facing endpoint for newsletter, waitlist, upcoming-product,
 * product-brief, and resource-download form submissions.
 *
 * These forms previously had no backend — they now sync to Mailchimp.
 *
 * Payload:
 *   {
 *     email: string;           // required
 *     formKey: string;         // tag key — e.g. "newsletter", "waitlist"
 *     firstName?: string;
 *     lastName?: string;
 *     company?: string;
 *     phone?: string;
 *   }
 * ----------------------------------------------------------------------------
 */

const STRAPI_URL = (
  process.env.STRAPI_URL ||
  process.env.NEXT_PUBLIC_STRAPI_URL ||
  "http://127.0.0.1:1338"
)
  .replace(/\/$/, "")
  .replace("localhost", "127.0.0.1");

function bad(error: string, status = 422) {
  return NextResponse.json({ ok: false, error }, { status });
}

const recentSubmissions = new Map<string, number>();

/** Form keys that grant explicit marketing consent on submission. */
const MARKETING_CONSENT_KEYS = new Set([
  "newsletter",
  "waitlist",
  "upcoming-products",
  "upcoming-usecase",
  "upcoming-evalkit",
  "upcoming-sdk",
  "upcoming-som",
  "upcoming-som-ble",
  "upcoming-som-lte",
  "upcoming-som-waitlist",
  "upcoming-som-waitlist-ble",
  "upcoming-som-waitlist-lte",
  "upcoming-waitlist",
  "upcoming-hardware-design",
  "upcoming-electronica",
]);

/** Display names for the team notification email, per form key. */
const FORM_NAME_MAP: Record<string, string> = {
  newsletter: "Newsletter Signup",
  waitlist: "Waitlist Signup",
  "upcoming-products": "Upcoming Products Waitlist",
  "upcoming-usecase": "Application / Use Case Inquiry",
  "upcoming-evalkit": "Evaluation Kit (DVK) Request",
  "upcoming-sdk": "ModelForge SDK Access Request",
  "developer-docs": "Developer Documentation Download",
  "upcoming-som": "SOM Inquiry",
  "upcoming-som-ble": "SOM (BLE) Inquiry",
  "upcoming-som-lte": "SOM (LTE) Inquiry",
  "upcoming-som-waitlist": "SOM Waitlist Signup",
  "upcoming-som-waitlist-ble": "SOM (BLE) Waitlist Signup",
  "upcoming-som-waitlist-lte": "SOM (LTE) Waitlist Signup",
  "upcoming-waitlist": "Waitlist Signup",
  "upcoming-hardware-design": "Hardware Design Updates Request",
  "upcoming-electronica": "Electronica 2026 Updates Request",
  "electronica-evalkit": "CES 2027 Lead",
  "upcoming-model-zoo": "Model Zoo Access Request",
  "product-brief": "Product Brief / Document Download",
  "resource-download": "Resources Page — Resource Download",
  "case-study": "Case Study Download",
  whitepaper: "Technical Whitepaper Download",
  "documents-access": "Documents Access Form",
};

function resolveSourcePage(rawSourcePage: unknown, referer: string | null): string | undefined {
  const explicit = typeof rawSourcePage === "string" ? rawSourcePage.trim() : "";
  if (explicit) return explicit;
  if (!referer) return undefined;
  try {
    return new URL(referer).pathname || undefined;
  } catch {
    return undefined;
  }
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
  const email = String(body.email ?? "").trim();
  const formKey = String(body.formKey ?? "newsletter").trim();
  const source = String(body.source ?? "").trim();
  const firstName = String(body.firstName ?? "").trim() || undefined;
  const lastName = String(body.lastName ?? "").trim() || undefined;
  const company = String(body.company ?? "").trim() || undefined;
  const phone = String(body.phone ?? "").trim() || undefined;
  const details = String(body.details ?? "").trim() || undefined;
  const demoType = String(body.demoType ?? "").trim() || undefined;
  const visitDate = String(body.visitDate ?? "").trim() || undefined;
  const timeSlot = String(body.timeSlot ?? "").trim() || undefined;
  const formSource = String(body.formSource ?? "").trim() || undefined;
  const product = String(body.product ?? "").trim() || undefined;
  const variant = String(body.variant ?? "").trim() || undefined;
  const resourceTitle = String(body.resourceTitle ?? "").trim() || undefined;
  const documentName = String(body.documentName ?? "").trim() || undefined;
  const formTitle = String(body.formTitle ?? "").trim() || undefined;
  const sourcePage = resolveSourcePage(body.sourcePage, req.headers.get("referer"));
  const customTags = Array.isArray(body.tags)
    ? (body.tags as unknown[])
        .filter((t): t is string => typeof t === "string" && Boolean(t.trim()))
        .map((t) => t.trim().toLowerCase())
    : undefined;

  // CES 2027 demo bookings accept consumer email domains (client decision) —
  // format-only validation for those keys; every other key keeps the block.
  // "electronica-evalkit" kept for backward compatibility with in-flight builds.
  const CONSUMER_EMAIL_FORM_KEYS = new Set(["electronica-evalkit", "ces-2027-demo"]);
  const emailValidation = CONSUMER_EMAIL_FORM_KEYS.has(formKey)
    ? isValidEmailFormat(email)
      ? { valid: true, normalized: email }
      : { valid: false, error: "Please enter a valid email address." }
    : validateBusinessEmail(email);
  if (!emailValidation.valid) {
    return bad(emailValidation.error!);
  }

  // Deduplicate rapid repeat submissions within 30 seconds
  const dedupKey = `${email.toLowerCase()}:${formKey}:${details || ""}`;
  const now = Date.now();
  const lastTime = recentSubmissions.get(dedupKey);
  if (lastTime && now - lastTime < 30_000) {
    return NextResponse.json({ ok: true, deduplicated: true });
  }
  recentSubmissions.set(dedupKey, now);
  if (recentSubmissions.size > 500) {
    for (const [k, time] of recentSubmissions.entries()) {
      if (now - time > 60_000) recentSubmissions.delete(k);
    }
  }

  // Marketing consent is checked if explicitly provided, else inferred by form key
  const marketingConsent =
    typeof body.consent === "boolean"
      ? body.consent
      : MARKETING_CONSENT_KEYS.has(formKey);

  // Team notification with everything the visitor submitted (goes to the
  // mapped recipients in FORM_RECIPIENT_MAP or Strapi Mail Setting fallback).
  const fields: MailField[] = [
    { label: "Email", value: email },
    ...(firstName ? [{ label: "First Name", value: firstName }] : []),
    ...(lastName ? [{ label: "Last Name", value: lastName }] : []),
    ...(company ? [{ label: "Company", value: company }] : []),
    ...(phone ? [{ label: "Phone", value: phone }] : []),
    ...(product ? [{ label: "Product / Module", value: product }] : []),
    ...(variant && variant !== product ? [{ label: "Module Variant", value: variant }] : []),
    ...(visitDate ? [{ label: "Preferred Visit Date", value: visitDate }] : []),
    ...(resourceTitle ? [{ label: "Resource / Title", value: resourceTitle }] : []),
    ...(documentName && documentName !== resourceTitle ? [{ label: "Document File", value: documentName }] : []),
    ...(formTitle && formTitle !== resourceTitle ? [{ label: "Popup Form Title", value: formTitle }] : []),
    ...(details ? [{ label: "Details", value: details }] : []),
  ];

  const meta: MailField[] = [
    ...(sourcePage ? [{ label: "Submitted From Page", value: sourcePage }] : []),
    { label: "Form Key", value: formKey },
  ];

  after(async () => {
    // The newsletter popup syncs strictly to Mailchimp only — no SMTP notification emails sent.
    // All other forms (SDK requests, Eval Kits, Whitepapers, Waitlist, etc.) continue sending team notification emails as usual.
    const isNewsletterSignup = formKey === "newsletter" || source === "newsletter-popup";

    if (!isNewsletterSignup) {
      await sendSubmissionMail({
        formName: FORM_NAME_MAP[formKey] ?? formKey,
        formKey,
        fields,
        meta,
        replyTo: email,
        requestId,
      }).catch((err) => {
        console.error(`[newsletter-mail][${requestId}] error:`, err);
      });
    }

    await addContactAndTag(
      { email, firstName, lastName, company, phone },
      formKey,
      marketingConsent,
      customTags,
    ).catch((err) => {
      console.error("[newsletter-mailchimp] error:", err);
    });

    // Store CES 2027 demo leads in the dedicated Strapi `ces-2027-lead` collection type
    const isCes2027Lead =
      sourcePage === "/CES-2027" ||
      formKey === "electronica-evalkit" ||
      formKey.includes("ces-2027") ||
      Boolean(customTags && customTags.some((t) => t.includes("ces-2027")));

    if (isCes2027Lead) {
      try {
        const strapiRes = await fetch(`${STRAPI_URL}/api/ces-2027-leads/submit`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            data: {
              email,
              firstName,
              lastName,
              company,
              phone,
              demoType: demoType ?? "onsite",
              visitDate,
              timeSlot,
              formSource,
              formKey,
              details: [
                product ? `Product: ${product}` : "",
                variant && variant !== product ? `Variant: ${variant}` : "",
                details ? `Details: ${details}` : "",
              ].filter(Boolean).join(" | ") || undefined,
              tags: customTags ?? ["ces-2027"],
              sourceUrl: sourcePage || "/CES-2027",
              subscribed: marketingConsent,
            },
          }),
          signal: AbortSignal.timeout(5000),
        });
        if (!strapiRes.ok) {
          const errText = await strapiRes.text().catch(() => "");
          console.error(
            `[newsletter-strapi-lead] ces-2027-leads/submit returned ${strapiRes.status}:`,
            errText,
          );
        }
      } catch (err) {
        console.error("[newsletter-strapi-lead] error saving CES 2027 lead:", err);
      }
    } else {
      // If lead is from the Electronica landing page or tagged for Electronica, store in Strapi
      const isElectronicaLead =
        formKey.includes("electronica") ||
        formKey.includes("evalkit") ||
        Boolean(customTags && customTags.some((t) => t.includes("electronica")));

      if (isElectronicaLead) {
        try {
          await fetch(`${STRAPI_URL}/api/electronica-leads/submit`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              data: {
                email,
                firstName,
                lastName,
                company,
                phone,
                formKey,
                details: [
                  product ? `Product: ${product}` : "",
                  variant && variant !== product ? `Variant: ${variant}` : "",
                  details ? `Details: ${details}` : "",
                ].filter(Boolean).join(" | ") || undefined,
                tags: customTags ?? ["electronica-2026"],
                sourceUrl: sourcePage || "/CES-2027",
                subscribed: marketingConsent,
              },
            }),
            signal: AbortSignal.timeout(5000),
          });
        } catch (err) {
          console.error("[newsletter-strapi-lead] error saving electronica lead:", err);
        }
      }
    }
  });

  // Always return success to the user — even if Mailchimp failed the form
  // submission itself is valid. The Mailchimp error is logged server-side.
  return NextResponse.json({ ok: true, mailchimp: true });
}
