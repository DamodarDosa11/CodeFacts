/**
 * Job Application API Route
 * 
 * Handles job application submissions from /app/careers/page.jsx
 * Sends formatted emails with resume attachments to the careers recipient using Nodemailer
 * 
 * SECURITY:
 * - This is a server-side API route (runtime: "nodejs")
 * - All email credentials are loaded from environment variables (server-side only)
 * - Uses lib/mail.ts for centralized mail configuration and validation
 * - Resume file is processed server-side only, never exposed to client
 * - No sensitive data is logged or exposed in responses
 * - Runs on Vercel Edge Runtime with full Node.js support
 */

import { getMailTransporter, getCareersRecipient, getSmtpUser, validateMailConfig } from "@/lib/mail";

export const runtime = "nodejs";

const MAX_RESUME_BYTES = 5 * 1024 * 1024;

const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));

function validateEmail(email) {
  const v = String(email || "").trim();
  if (!v) return "Email is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "A valid email is required.";
  return null;
}

function validatePhoneOptional(phone) {
  const v = String(phone || "").trim();
  if (!v) return null;
  if (!/^\+?[\d\s\-()]+$/.test(v)) return "Phone number contains invalid characters.";
  const digits = v.replace(/\D/g, "");
  if (digits.length < 7)  return "Phone number is too short (minimum 7 digits).";
  if (digits.length > 15) return "Phone number is too long (maximum 15 digits).";
  return null;
}

function validateLinkedinOptional(url) {
  const v = String(url || "").trim();
  if (!v) return null;
  try {
    const parsed = new URL(v);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return "LinkedIn URL must start with http:// or https://";
    }
    return null;
  } catch {
    return "LinkedIn URL is not valid.";
  }
}

function validateResume(resume) {
  if (!resume || typeof resume === "string" || resume.size === 0) return "Please attach a resume (PDF).";
  if (resume.size > MAX_RESUME_BYTES) return "Resume must be under 5 MB.";
  const isPdf =
    resume.type === "application/pdf" ||
    (resume.name && resume.name.toLowerCase().endsWith(".pdf"));
  if (!isPdf) return "Resume must be a PDF file.";
  return null;
}

function buildEmailHtml({ name, email, phone, linkedin, role, message, resumeName }) {
  return `
<div style="font-family:'Segoe UI',system-ui,-apple-system,Roboto,Helvetica,Arial,sans-serif;max-width:640px;margin:0 auto;background:#fff;padding:24px">
 <div style="border:1px solid #e0e0e0;border-radius:12px;padding:28px 32px;background:#fff">
  <h2 style="color:#0f172a;margin:0 0 28px;font-weight:700;font-size:26px;letter-spacing:-0.3px">New Job Application Received</h2>

  <table width="100%" style="border-collapse:separate;border-spacing:0;margin-bottom:14px"><tr>
   <td style="width:48%;padding:14px 18px;border:1px solid #e0e0e0;border-radius:8px;vertical-align:top">
    <div style="font-size:11px;color:#94a3b8;letter-spacing:1.2px;margin-bottom:6px">CANDIDATE</div>
    <div style="font-size:16px;color:#0f172a;font-weight:600">${esc(name)}</div>
   </td>
   <td style="width:4%"></td>
   <td style="width:48%;padding:14px 18px;border:1px solid #e0e0e0;border-radius:8px;vertical-align:top;background:#f8fafc">
    <div style="font-size:11px;color:#94a3b8;letter-spacing:1.2px;margin-bottom:6px">APPLYING FOR</div>
    <div style="font-size:16px;color:#1e40af;font-weight:700">${esc(role)}</div>
   </td>
  </tr></table>

  <table width="100%" style="border-collapse:separate;border-spacing:0;margin-bottom:14px"><tr>
   <td style="width:48%;padding:14px 18px;border:1px solid #e0e0e0;border-radius:8px;vertical-align:top">
    <div style="font-size:11px;color:#94a3b8;letter-spacing:1.2px;margin-bottom:6px">EMAIL</div>
    <a href="mailto:${esc(email)}" style="font-size:15px;color:#2563eb;text-decoration:none;word-break:break-all">${esc(email)}</a>
   </td>
   <td style="width:4%"></td>
   <td style="width:48%;padding:14px 18px;border:1px solid #e0e0e0;border-radius:8px;vertical-align:top">
    <div style="font-size:11px;color:#94a3b8;letter-spacing:1.2px;margin-bottom:6px">PHONE</div>
    ${
      phone
        ? `<a href="tel:${esc(phone)}" style="font-size:15px;color:#2563eb;text-decoration:none">${esc(phone)}</a>`
        : `<div style="font-size:15px;color:#94a3b8">Not provided</div>`
    }
   </td>
  </tr></table>

  <div style="padding:14px 18px;border:1px solid #e0e0e0;border-radius:8px;margin-bottom:14px">
   <div style="font-size:11px;color:#94a3b8;letter-spacing:1.2px;margin-bottom:6px">LINKEDIN</div>
   ${
     linkedin
       ? `<a href="${esc(linkedin)}" target="_blank" rel="noopener" style="font-size:15px;color:#2563eb;text-decoration:none;word-break:break-all">${esc(linkedin)}</a>`
       : `<div style="font-size:15px;color:#94a3b8">Not provided</div>`
   }
  </div>

  <div style="padding:14px 18px;border:1px solid #e0e0e0;border-radius:8px;margin-bottom:14px">
   <div style="font-size:11px;color:#94a3b8;letter-spacing:1.2px;margin-bottom:6px">WHY CODEFACTS</div>
   <div style="font-size:15px;color:#334155;line-height:1.6;white-space:pre-line">${esc((message || "").trim() || "(No message provided.)")}</div>
  </div>

  <div style="padding:14px 18px;border:1px solid #e0e0e0;border-radius:8px;margin-bottom:24px;background:#fff7ed">
   <div style="font-size:11px;color:#94a3b8;letter-spacing:1.2px;margin-bottom:6px">RESUME</div>
   <div style="font-size:15px;color:#0f172a;font-weight:600">📎 ${esc(resumeName || "resume.pdf")}</div>
   <div style="font-size:12px;color:#94a3b8;margin-top:4px">Attached to this email as a PDF.</div>
  </div>

  <p style="text-align:center;color:#94a3b8;font-size:12px;margin:0">This email was sent from the CodeFacts careers form.</p>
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
    console.error("[apply] Mail config validation failed:", error.message);
    return false;
  }
}

export async function POST(req) {
  let formData;
  try {
    formData = await req.formData();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name     = (formData.get("name")     || "").toString().trim();
  const email    = (formData.get("email")    || "").toString().trim();
  const phone    = (formData.get("phone")    || "").toString().trim();
  const linkedin = (formData.get("linkedin") || "").toString().trim();
  const role     = (formData.get("role")     || "").toString().trim();
  const message  = (formData.get("message")  || "").toString().trim();
  const resume   = formData.get("resume");

  if (!name) return Response.json({ error: "Name is required." }, { status: 400 });

  const ee = validateEmail(email);
  if (ee) return Response.json({ error: ee }, { status: 400 });

  const pe = validatePhoneOptional(phone);
  if (pe) return Response.json({ error: pe }, { status: 400 });

  const le = validateLinkedinOptional(linkedin);
  if (le) return Response.json({ error: le }, { status: 400 });

  if (!role) return Response.json({ error: "Please select a role." }, { status: 400 });

  const re = validateResume(resume);
  if (re) return Response.json({ error: re }, { status: 400 });

  if (!credentialsLookValid()) {
    return Response.json(
      { error: "Email service is not configured. Please contact the site administrator." },
      { status: 500 }
    );
  }

  let buffer;
  try {
    buffer = Buffer.from(await resume.arrayBuffer());
  } catch (err) {
    console.error("[apply] failed reading resume:", err);
    return Response.json({ error: "Could not read the attached resume. Please try again." }, { status: 400 });
  }

  try {
    const recipient = getCareersRecipient();
    const smtpUser = getSmtpUser();
    
    await getTransporter().sendMail({
      from:    `"CodeFacts Careers" <${smtpUser}>`,
      to:      recipient,
      replyTo: email,
      subject: `New Application: ${name} — ${role}`,
      html:    buildEmailHtml({
        name, email, phone, linkedin, role, message,
        resumeName: resume.name,
      }),
      attachments: [
        {
          filename:    resume.name || "resume.pdf",
          content:     buffer,
          contentType: "application/pdf",
        },
      ],
    });
    return Response.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("[apply] send failed:", err);
    return Response.json({ error: `Failed to send: ${err.message}` }, { status: 500 });
  }
}