/**
 * Contact Form API Route
 *
 * Handles form submissions from /app/contact/page.jsx and the shared Footer form.
 * Sends formatted emails to the contact recipient using Nodemailer.
 *
 * SECURITY:
 * - Server-side API route (runtime: "nodejs"); credentials from env via lib/mail.
 * - Server-side validation + length caps (client validation is not trusted).
 * - All field values are HTML-escaped before insertion into the email body.
 * - Any value placed in a mail header is CRLF-stripped (header-injection defense).
 * - Honeypot + best-effort rate limiting to deter automated abuse.
 * - Generic error messages returned to clients; details logged server-side only.
 */

import { getMailTransporter, getContactRecipient, getSmtpUser, validateMailConfig } from "@/lib/mail";

export const runtime = "nodejs";

/* ── limits ─────────────────────────────────────────────────────────────── */
const MAX = {
  fullName: 120, email: 200, phone: 32, company: 160,
  requirement: 80, country: 80, budget: 80, message: 5000,
};

/* Best-effort, per-instance rate limit. NOTE: an in-memory Map resets on cold
   starts and is NOT shared across serverless instances — it slows naive abuse
   but is not a hard guarantee. For production use Vercel KV / Upstash Redis. */
const RL_WINDOW_MS = 60_000;
const RL_MAX = 5;
const _hits = new Map(); // ip -> number[] (timestamps)
function rateLimited(ip) {
  const now = Date.now();
  const recent = (_hits.get(ip) || []).filter((t) => now - t < RL_WINDOW_MS);
  if (recent.length >= RL_MAX) {
    _hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  _hits.set(ip, recent);
  return false;
}
function clientIp(req) {
  const xff = req.headers.get("x-forwarded-for") || "";
  return xff.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
}

/* ── helpers ────────────────────────────────────────────────────────────── */
const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[c]);

/* Strip CR/LF (and collapse) for any value that goes into an email header. */
const headerSafe = (s = "") => String(s).replace(/[\r\n\t]+/g, " ").trim();

const cap = (s, n) => String(s || "").slice(0, n);

function normalizeBody(b) {
  const fullName =
    (b.fullName || "").trim() ||
    `${(b.firstName || "").trim()} ${(b.lastName || "").trim()}`.trim();
  return {
    fullName:    cap(fullName, MAX.fullName).trim(),
    email:       cap((b.email       || "").trim(), MAX.email),
    phone:       cap((b.phone       || b.mobile   || "").trim(), MAX.phone),
    company:     cap((b.company     || "").trim(), MAX.company),
    requirement: cap((b.requirement || b.category || "").trim(), MAX.requirement),
    country:     cap((b.country     || "").trim(), MAX.country),
    budget:      cap((b.budget      || "").trim(), MAX.budget),
    message:     cap((b.message     || "").trim(), MAX.message),
  };
}

function validate(f) {
  if (!f.fullName) return "Full name is required.";
  if (!f.email) return "Email is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) return "A valid email is required.";
  if (!f.phone) return "Phone number is required.";
  if (!/^\+?[\d\s\-()]+$/.test(f.phone)) return "Phone number contains invalid characters.";
  const digits = f.phone.replace(/\D/g, "");
  if (digits.length < 7)  return "Phone number is too short (minimum 7 digits).";
  if (digits.length > 15) return "Phone number is too long (maximum 15 digits).";
  if (!f.company)     return "Company name is required.";
  if (!f.requirement) return "Please select a requirement / category.";
  return null;
}

function field(label, value, accent = false) {
  return `
   <td style="width:48%;padding:14px 18px;border:1px solid #e0e0e0;border-radius:8px;vertical-align:top${accent ? ";background:#f8fafc" : ""}">
    <div style="font-size:11px;color:#94a3b8;letter-spacing:1.2px;margin-bottom:6px">${esc(label)}</div>
    <div style="font-size:16px;color:${accent ? "#1e40af" : "#0f172a"};font-weight:${accent ? 700 : 600}">${esc(value)}</div>
   </td>`;
}

function buildEmailHtml(f) {
  // When codefactssolutions@gmail.com receives this email and opens it in Gmail (browser),
  // clicking the enquirer's email below opens Gmail compose pre-filled to reply to them.
  const gmailReplyUrl =
    "https://mail.google.com/mail/?view=cm" +
    "&to="   + encodeURIComponent(f.email) +
    "&su="   + encodeURIComponent("Re: " + f.requirement + " \u2014 " + f.company) +
    "&body=" + encodeURIComponent(
      "Hi " + f.fullName + ",\n\nThank you for reaching out to CodeFacts.\n\n" +
      "Best regards,\nCodeFacts Team"
    );

  const optionalRows = [];
  if (f.country) {
    optionalRows.push(`
     <div style="padding:14px 18px;border:1px solid #e0e0e0;border-radius:8px;margin-bottom:14px">
      <div style="font-size:11px;color:#94a3b8;letter-spacing:1.2px;margin-bottom:6px">COUNTRY</div>
      <div style="font-size:15px;color:#334155">${esc(f.country)}</div>
     </div>`);
  }
  if (f.budget) {
    optionalRows.push(`
     <div style="padding:14px 18px;border:1px solid #e0e0e0;border-radius:8px;margin-bottom:14px">
      <div style="font-size:11px;color:#94a3b8;letter-spacing:1.2px;margin-bottom:6px">BUDGET</div>
      <div style="font-size:15px;color:#334155">${esc(f.budget)}</div>
     </div>`);
  }

  return `
<div style="font-family:'Segoe UI',system-ui,-apple-system,Roboto,Helvetica,Arial,sans-serif;max-width:640px;margin:0 auto;background:#fff;padding:24px">
 <div style="border:1px solid #e0e0e0;border-radius:12px;padding:28px 32px;background:#fff">
  <h2 style="color:#0f172a;margin:0 0 28px;font-weight:700;font-size:26px;letter-spacing:-0.3px">New Requirement Received</h2>

  <table width="100%" style="border-collapse:separate;border-spacing:0;margin-bottom:14px"><tr>
   ${field("FULL NAME", f.fullName)}
   <td style="width:4%"></td>
   ${field("COMPANY", f.company)}
  </tr></table>

  <table width="100%" style="border-collapse:separate;border-spacing:0;margin-bottom:14px"><tr>
   <td style="width:48%;padding:14px 18px;border:1px solid #e0e0e0;border-radius:8px;vertical-align:top">
    <div style="font-size:11px;color:#94a3b8;letter-spacing:1.2px;margin-bottom:6px">EMAIL</div>
    <a href="${esc(gmailReplyUrl)}" target="_blank" style="font-size:15px;color:#2563eb;text-decoration:none;word-break:break-all">${esc(f.email)}</a>
   </td>
   <td style="width:4%"></td>
   <td style="width:48%;padding:14px 18px;border:1px solid #e0e0e0;border-radius:8px;vertical-align:top">
    <div style="font-size:11px;color:#94a3b8;letter-spacing:1.2px;margin-bottom:6px">PHONE NUMBER</div>
    <a href="tel:${esc(f.phone)}" style="font-size:15px;color:#2563eb;text-decoration:none">${esc(f.phone)}</a>
   </td>
  </tr></table>

  <div style="padding:14px 18px;border:1px solid #e0e0e0;border-radius:8px;margin-bottom:14px;background:#f8fafc">
   <div style="font-size:11px;color:#94a3b8;letter-spacing:1.2px;margin-bottom:6px">REQUIREMENT</div>
   <div style="font-size:17px;color:#1e40af;font-weight:700">${esc(f.requirement)}</div>
  </div>

  ${optionalRows.join("\n")}

  <div style="padding:14px 18px;border:1px solid #e0e0e0;border-radius:8px;margin-bottom:24px">
   <div style="font-size:11px;color:#94a3b8;letter-spacing:1.2px;margin-bottom:6px">MESSAGE / QUERY</div>
   <div style="font-size:15px;color:#334155;line-height:1.6;white-space:pre-line">${esc(f.message || "(No additional details provided.)")}</div>
  </div>

  <p style="text-align:center;color:#94a3b8;font-size:12px;margin:0">This email was sent from the CodeFacts website contact form.</p>
 </div>
</div>`.trim();
}

let _transporter = null;
function getTransporter() {
  if (!_transporter) {
    _transporter = getMailTransporter();
  }
  return _transporter;
}

function credentialsLookValid() {
  try {
    validateMailConfig();
    return true;
  } catch (error) {
    console.error("[contact] Mail config validation failed:", error.message);
    return false;
  }
}

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ success: false, error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: real users never fill the hidden `website` field. Bots do.
  // Respond 200 so the bot believes it succeeded, but send nothing.
  if (body && typeof body.website === "string" && body.website.trim() !== "") {
    return Response.json({ success: true }, { status: 200 });
  }

  // Best-effort throttle (see note on the limiter above).
  if (rateLimited(clientIp(req))) {
    return Response.json(
      { success: false, error: "Too many requests. Please try again in a minute." },
      { status: 429 }
    );
  }

  const f = normalizeBody(body);

  const error = validate(f);
  if (error) {
    return Response.json({ success: false, error }, { status: 400 });
  }

  if (!credentialsLookValid()) {
    return Response.json(
      { success: false, error: "Email service is not configured. Please contact the site administrator." },
      { status: 500 }
    );
  }

  try {
    const recipient = getContactRecipient();
    const smtpUser = getSmtpUser();

    await getTransporter().sendMail({
      from:    `"CodeFacts Website" <${smtpUser}>`,
      to:      recipient,
      replyTo: f.email,
      subject: headerSafe(`New Enquiry: ${f.fullName} — ${f.company} — ${f.requirement}`),
      html:    buildEmailHtml(f),
    });
    return Response.json({ success: true }, { status: 200 });
  } catch (err) {
    // Log details server-side only; never expose err.message to the client.
    console.error("[contact] send failed:", err);
    return Response.json(
      { success: false, error: "Couldn't send your message right now. Please try again later." },
      { status: 500 }
    );
  }
}