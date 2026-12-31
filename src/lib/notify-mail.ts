import nodemailer from "nodemailer";
import crypto from "crypto";

/**
 * src/lib/notify-mail.ts
 * ----------------------------------------------------------------------------
 * Shared mail notifier for ALL form submissions (contact, partner inquiry,
 * partner application, job application, newsletter family, bookings).
 *
 * Every submission goes to the FIXED_MAIL_RECIPIENTS below — hardcoded, so
 * they always receive every form. Entries added in Strapi → Mail Setting
 * are included ON TOP of the hardcoded list (deduped case-insensitively —
 * an address present in both is emailed once). If Strapi is unreachable,
 * the hardcoded list still receives everything. To change the constant
 * recipients, edit the list here; to add/remove adjustable ones, use the CMS.
 *
 * SMTP is configured in .env / .env.local:
 *
 *   SMTP_HOST=smtp.office365.com     <- your SMTP server
 *   SMTP_PORT=587                    <- 587 (TLS) or 465 (SSL)
 *   SMTP_SECURE=false                <- true for port 465
 *   SMTP_USER=you@example.com        <- SMTP login (the sender)
 *   SMTP_PASS=app-password           <- SMTP password / app password
 *   MAIL_FROM="Ambient Site <you@example.com>"
 *
 * If SMTP_* are not set the helper silently no-ops (submissions still store
 * in Strapi), so the site never breaks because of mail config.
 * ----------------------------------------------------------------------------
 */

/** Fixed recipients for every unmapped/fallback form in the project. */
export const FIXED_MAIL_RECIPIENTS = [
  "marketing@ambientscientific.ai",
];

/**
 * Authoritative recipient routing per formKey, strictly mirroring the Google Sheet.
 * https://docs.google.com/spreadsheets/d/1gJIJiSiukSux7Vqosgbdk5Iwb2vGoWsQAoYWWtlQcmM/edit?gid=0#gid=0
 * When a formKey matches an entry here, submissions route EXCLUSIVELY to these recipients,
 * bypassing Strapi global mail settings to prevent recipient pollution.
 */
export const FORM_RECIPIENT_MAP: Record<string, string[]> = {
  // Contact Us track forms
  "contact-developer": [
    "saharsh@ambientscientific.ai",
    "chandra@ambientscientific.ai",
    "gourav@ambientscientific.ai",
    "dheeraj@ambientscientific.ai",
  ],
  "contact-media": [
    "saharsh@ambientscientific.ai",
    "rchowdhury@ambientscientific.ai",
    "divya@ambientscientific.ai",
  ],
  "contact-sales": [
    "saharsh@ambientscientific.ai",
    "abdur@ambientscientific.ai",
  ],

  // Case Studies & Technical Whitepapers
  "case-study": [
    "saharsh@ambientscientific.ai",
    "chandra@ambientscientific.ai",
    "abdur@ambientscientific.ai",
  ],
  whitepaper: [
    "saharsh@ambientscientific.ai",
    "chandra@ambientscientific.ai",
    "abdur@ambientscientific.ai",
  ],
  "resource-download": [
    "saharsh@ambientscientific.ai",
    "chandra@ambientscientific.ai",
    "abdur@ambientscientific.ai",
  ],

  // Use Case Discussions
  "upcoming-usecase": [
    "saharsh@ambientscientific.ai",
    "chandra@ambientscientific.ai",
    "abdur@ambientscientific.ai",
  ],

  // Developer Hub & Technical Documentation
  "developer-docs": [
    "saharsh@ambientscientific.ai",
    "abdur@ambientscientific.ai",
  ],
  "upcoming-sdk": [
    "saharsh@ambientscientific.ai",
    "abdur@ambientscientific.ai",
  ],

  // Model Zoo
  "model-zoo-request": [
    "saharsh@ambientscientific.ai",
    "abdur@ambientscientific.ai",
  ],
  "upcoming-model-zoo": [
    "saharsh@ambientscientific.ai",
    "abdur@ambientscientific.ai",
  ],

  // Hardware, EVKs & SOMs
  "upcoming-evalkit": [
    "saharsh@ambientscientific.ai",
    "abdur@ambientscientific.ai",
  ],
  "upcoming-som": [
    "saharsh@ambientscientific.ai",
    "abdur@ambientscientific.ai",
  ],
  "upcoming-som-ble": [
    "saharsh@ambientscientific.ai",
    "abdur@ambientscientific.ai",
  ],
  "upcoming-som-lte": [
    "saharsh@ambientscientific.ai",
    "abdur@ambientscientific.ai",
  ],
  "upcoming-som-waitlist": [
    "saharsh@ambientscientific.ai",
    "abdur@ambientscientific.ai",
  ],
  "upcoming-som-waitlist-ble": [
    "saharsh@ambientscientific.ai",
    "abdur@ambientscientific.ai",
  ],
  "upcoming-som-waitlist-lte": [
    "saharsh@ambientscientific.ai",
    "abdur@ambientscientific.ai",
  ],
  "upcoming-products": [
    "saharsh@ambientscientific.ai",
    "abdur@ambientscientific.ai",
  ],
  "upcoming-hardware-design": [
    "saharsh@ambientscientific.ai",
    "abdur@ambientscientific.ai",
  ],
  "product-brief": [
    "saharsh@ambientscientific.ai",
    "abdur@ambientscientific.ai",
  ],
  "electronica-evalkit": [
    "saharsh@ambientscientific.ai",
    "abdur@ambientscientific.ai",
    "rchowdhury@ambientscientific.ai",
  ],
  // CES 2027 demo form (renamed from electronica-evalkit) — same recipients.
  "ces-2027-demo": [
    "saharsh@ambientscientific.ai",
    "abdur@ambientscientific.ai",
    "rchowdhury@ambientscientific.ai",
  ],

  // Ambient Collaterals (/ambient-collaterals) access gate & per-download notifications
  "documents-access": [
    "rchowdhury@ambientscientific.ai",
  ],
  "documents-download": [
    "rchowdhury@ambientscientific.ai",
  ],
};

export type MailAttachment = {
  filename: string;
  content: Buffer;
  contentType?: string;
};

export type MailField = { label: string; value: string };

/* ---------------------------------------------------------------------------
 * Additional recipients from the Strapi "Mail Setting" single type —
 * ADDITIVE to the hardcoded list, deduped case-insensitively.
 * GET {STRAPI_URL}/api/mail-settings/recipients  (server-to-server)
 * Cached for 5 minutes so every submission doesn't hit the CMS. If Strapi
 * is unreachable the hardcoded list still receives everything.
 * ------------------------------------------------------------------------- */

type StrapiRecipients = { to: string[]; cc: string[] };

let strapiRecipients: StrapiRecipients | null = null;
let strapiFetchedAt = 0;
let strapiFetchPromise: Promise<StrapiRecipients | null> | null = null;
const RECIPIENT_CACHE_MS = 5 * 60 * 1000;

async function fetchStrapiRecipients(): Promise<StrapiRecipients | null> {
  const base = (
    process.env.STRAPI_URL ||
    process.env.NEXT_PUBLIC_STRAPI_URL ||
    "http://127.0.0.1:1338"
  ).replace(/\/$/, "").replace("localhost", "127.0.0.1");

  const headers: Record<string, string> = {};
  if (process.env.MAIL_SETTING_SECRET) {
    headers["x-mail-secret"] = process.env.MAIL_SETTING_SECRET;
  }

  try {
    const res = await fetch(`${base}/api/mail-settings/recipients`, {
      headers,
      cache: "no-store",
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) return null;
    const json = await res.json();
    if (!json) return null;
    return {
      to: Array.isArray(json.to) ? json.to.filter((e: unknown) => typeof e === "string") : [],
      cc: Array.isArray(json.cc) ? json.cc.filter((e: unknown) => typeof e === "string") : [],
    };
  } catch {
    return null;
  }
}

async function getStrapiRecipients(): Promise<StrapiRecipients | null> {
  if (Date.now() - strapiFetchedAt < RECIPIENT_CACHE_MS) return strapiRecipients;
  if (!strapiFetchPromise) {
    strapiFetchPromise = fetchStrapiRecipients()
      .then((result) => {
        strapiRecipients = result;
        strapiFetchedAt = Date.now();
        return result;
      })
      .finally(() => {
        strapiFetchPromise = null;
      });
  }
  return strapiFetchPromise;
}

function dedupeEmails(emails: string[]): string[] {
  const seen = new Set<string>();
  return emails.filter((e) => {
    const key = e.trim().toLowerCase();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** Hardcoded recipients + Strapi Mail Setting entries, deduped (case-insensitive). */
async function resolveRecipients(): Promise<{ to: string[]; cc: string[] }> {
  const strapi = await getStrapiRecipients();
  const to = dedupeEmails([...FIXED_MAIL_RECIPIENTS, ...(strapi?.to ?? [])]);
  const toSet = new Set(to.map((e) => e.toLowerCase()));
  const cc = dedupeEmails((strapi?.cc ?? []).filter((e) => !toSet.has(e.toLowerCase())));
  return { to, cc };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderValue(value: string): string {
  const text = escapeHtml(value || "—");
  return /[\r\n]/.test(value) ? `<pre style="margin:0;font:13px/1.5 monospace;white-space:pre-wrap">${text}</pre>` : text;
}

function maskEmail(email?: string): string {
  if (!email || !email.includes("@")) return "—";
  const [user, domain] = email.split("@");
  if (user.length <= 2) return `${user[0]}*@${domain}`;
  return `${user[0]}${"*".repeat(Math.min(user.length - 2, 8))}${user[user.length - 1]}@${domain}`;
}

export type SendSubmissionMailOptions = {
  formName: string;
  fields: MailField[];
  replyTo?: string;
  attachments?: MailAttachment[];
  meta?: MailField[];
  recipients?: string[];
  formKey?: string;
  requestId?: string;
};

export async function sendSubmissionMail(options: SendSubmissionMailOptions): Promise<void> {
  const { formName, fields, replyTo, attachments, meta = [], recipients, formKey } = options;
  const reqId = options.requestId || crypto.randomUUID();

  let toList: string[];
  let ccList: string[] = [];

  if (recipients && recipients.length > 0) {
    toList = dedupeEmails(recipients);
  } else if (formKey && FORM_RECIPIENT_MAP[formKey]) {
    toList = dedupeEmails(FORM_RECIPIENT_MAP[formKey]);
  } else {
    const resolved = await resolveRecipients();
    toList = resolved.to;
    ccList = resolved.cc;
  }

  const to = toList.join(", ");

  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.log(
      `[mail][${reqId}] skipped (${formName}) — SMTP_HOST/SMTP_USER/SMTP_PASS not configured.`,
    );
    return;
  }

  const port = Number(process.env.SMTP_PORT || 587);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE === "true" || port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 5_000,
    socketTimeout: 15_000,
  });

  const row = (f: MailField) =>
    `<tr>
      <td style="padding:8px 14px;border:1px solid #2a2a2a;background:#111;color:#a4a4a4;font:13px/1.5 Arial,sans-serif;vertical-align:top;white-space:nowrap">${escapeHtml(f.label)}</td>
      <td style="padding:8px 14px;border:1px solid #2a2a2a;color:#f0f0f0;font:14px/1.5 Arial,sans-serif;vertical-align:top">${renderValue(f.value)}</td>
    </tr>`;

  const allFields = [...fields, ...meta];
  const html = `
    <div style="background:#0a0a0a;padding:24px;font-family:Arial,sans-serif">
      <h2 style="color:#53d824;margin:0 0 4px;font-size:18px">New ${escapeHtml(formName)}</h2>
      <p style="color:#a4a4a4;margin:0 0 18px;font-size:13px">Submitted on the Ambient Scientific website</p>
      <table style="border-collapse:collapse;min-width:420px">${allFields.map(row).join("")}</table>
      ${attachments?.length ? `<p style="color:#a4a4a4;margin:16px 0 0;font-size:12px">${attachments.length} attachment(s) included.</p>` : ""}
    </div>`;

  const text = allFields.map((f) => `${f.label}: ${f.value}`).join("\n");

  let attempts = 0;
  const maxAttempts = 2;
  while (attempts < maxAttempts) {
    attempts++;
    try {
      await transport.sendMail({
        from: process.env.MAIL_FROM || process.env.SMTP_USER,
        to,
        cc: ccList.length ? ccList.join(", ") : undefined,
        replyTo: replyTo,
        subject: `[Ambient] New ${formName} — ${new Date().toLocaleString("en-GB")}`,
        text,
        html,
        attachments: attachments?.length ? attachments : undefined,
      });
      console.log(`[mail][${reqId}] sent (${formName}) to ${toList.length} recipients (sender: ${maskEmail(replyTo)})`);
      return;
    } catch (err) {
      if (attempts >= maxAttempts) {
        // Output structured dead-letter event for monitoring without logging sensitive user details
        console.error(
          JSON.stringify({
            event: "mail_delivery_failed",
            requestId: reqId,
            formName,
            formKey: formKey || "unmapped",
            recipientsCount: toList.length,
            senderMasked: maskEmail(replyTo),
            timestamp: new Date().toISOString(),
            error: err instanceof Error ? err.message : String(err),
          })
        );
      } else {
        console.warn(`[mail][${reqId}] attempt ${attempts} failed (${formName}), retrying in 1s...`);
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }
    }
  }
}


/**
 * Emails a download link directly to the visitor (e.g. the 1.55 GB Model Zoo
 * archive — handy when an immediate download is impractical). The link lives
 * server-side in the calling route; this helper only formats and sends.
 * Silently no-ops (logged) when SMTP is not configured.
 */
export type DownloadLinkEmailOptions = {
  email: string;
  fileName: string;
  fileSize: string;
  fileOs: string;
  link: string;
};

export async function sendDownloadLinkEmail(options: DownloadLinkEmailOptions): Promise<{ sent: boolean }> {
  const { email, fileName, fileSize, fileOs, link } = options;
  const reqId = crypto.randomUUID();

  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.log(
      `[mail][${reqId}] download-link skipped — SMTP_HOST/SMTP_USER/SMTP_PASS not configured.`,
    );
    return { sent: false };
  }

  const port = Number(process.env.SMTP_PORT || 587);
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE === "true" || port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 5_000,
    socketTimeout: 15_000,
  });

  const html = `
    <div style="background:#0a0a0a;padding:32px;font-family:Arial,sans-serif">
      <p style="color:#53d824;margin:0 0 6px;font-size:13px;letter-spacing:1px;text-transform:uppercase">Ambient Scientific</p>
      <h2 style="color:#ffffff;margin:0 0 12px;font-size:20px">Your Model Zoo download</h2>
      <p style="color:#a4a4a4;margin:0 0 20px;font-size:14px;line-height:1.6">Thanks for your interest in the Ambient Model Zoo. Your download is ready:</p>
      <p style="margin:0 0 20px">
        <a href="${link}" style="display:inline-block;background:#53d824;color:#0a0a0a;font:bold 14px Arial,sans-serif;padding:12px 28px;text-decoration:none;border-radius:2px">Download ${escapeHtml(fileName)}</a>
      </p>
      <p style="color:#8a8a8a;margin:0 0 6px;font-size:13px;line-height:1.6">
        File: ${escapeHtml(fileName)}<br/>
        Size: ${escapeHtml(fileSize)}<br/>
        OS: ${escapeHtml(fileOs)}
      </p>
      <p style="color:#8a8a8a;margin:18px 0 0;font-size:12px;line-height:1.6">
        If the button doesn't work, copy this link into your browser:<br/>
        <a href="${link}" style="color:#53d824;word-break:break-all">${link}</a>
      </p>
    </div>`;

  const text = `Your Ambient Model Zoo download is ready.

Download: ${link}
File: ${fileName}
Size: ${fileSize}
OS: ${fileOs}

If the link doesn't work, copy it into your browser.`;

  let attempts = 0;
  const maxAttempts = 2;
  while (attempts < maxAttempts) {
    attempts++;
    try {
      await transport.sendMail({
        from: process.env.MAIL_FROM || process.env.SMTP_USER,
        to: email,
        subject: "[Ambient] Your Model Zoo download link",
        text,
        html,
      });
      console.log(`[mail][${reqId}] download-link sent to ${email} (${fileName}).`);
      return { sent: true };
    } catch (err) {
      if (attempts >= maxAttempts) {
        console.error(`[mail][${reqId}] download-link failed after ${maxAttempts} attempts:`, err);
        return { sent: false };
      }
    }
  }
  return { sent: false };
}
