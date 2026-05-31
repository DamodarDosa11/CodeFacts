"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { themes } from "@/components/themes/themes";

const COMPANY_EMAIL =
  process.env.NEXT_PUBLIC_COMPANY_EMAIL || "codefactssolutions@gmail.com";

const REQUIREMENT_OPTIONS = [
  "AI Agents & Automation",
  "Software Development",
  "Internet Of Things",
  "Web Development",
  "Mobile App Development",
  "SaaS Product",
  "UI/UX Design",
  "Digital Marketing",
];

// Gmail compose URL — opens Gmail web interface for all users
// Works universally in browsers, pre-fills the 'To:' field
const EMAIL_HREF = `https://mail.google.com/mail/?view=cm&fs=1&to=${COMPANY_EMAIL}`;

function validatePhone(phone) {
  const v = String(phone || "").trim();
  if (!v) return "Phone number is required.";
  if (!/^\d+$/.test(v)) return "Phone number must contain digits only.";
  if (v.length < 7)  return "Phone number is too short (minimum 7 digits).";
  if (v.length > 15) return "Phone number is too long (maximum 15 digits).";
  return null;
}

function validateEmail(email) {
  const v = String(email || "").trim();
  if (!v) return "Email is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "A valid email is required.";
  return null;
}

function validateForm(f) {
  if (!f.fullName?.trim()) return "Full name is required.";
  const ee = validateEmail(f.email); if (ee) return ee;
  const pe = validatePhone(f.phone); if (pe) return pe;
  if (!f.company?.trim()) return "Company name is required.";
  if (!f.requirement?.trim()) return "Please select a requirement.";
  if (!REQUIREMENT_OPTIONS.includes(f.requirement)) return "Please select a valid requirement.";
  return null;
}

const Footer = () => {
  const theme = themes.blue;

  const [formData, setFormData] = useState({
    fullName: "", email: "", phone: "", company: "", requirement: "", message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus]   = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhoneChange = (e) => {
    const v = e.target.value.replace(/\D/g, "").slice(0, 15);
    setFormData({ ...formData, phone: v });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    const validationError = validateForm(formData);
    if (validationError) {
      setStatus({ type: "error", message: validationError });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      let data = null;
      try { data = await res.json(); } catch {}

      if (res.ok && data?.success) {
        setStatus({
          type: "success",
          message: "Email sent successfully — we'll get back to you within 24 hours.",
        });
        setFormData({ fullName: "", email: "", phone: "", company: "", requirement: "", message: "" });
      } else {
        setStatus({
          type: "error",
          message: data?.error || `Failed to send (HTTP ${res.status}). Please try again.`,
        });
      }
    } catch (err) {
      setStatus({
        type: "error",
        message:
          "Something went wrong sending your message. Please try again, or email us directly.",
      });
    } finally {
      setLoading(false);
    }
  };

  const addresses = [
    { country: "USA",   line_1: "30 N Gould St Ste R",                  line_2: "Sheridan, WY 82801",            phone: "+1-315-407-4074", phoneLabel: "(+1) 315 407 4074" },
    { country: "India", line_1: "Kakatiya's Golden Crystal, Manikonda", line_2: "Hyderabad, Telangana - 500089", phone: "+91-8121007159",  phoneLabel: "(+91) 8121007159"  },
  ];

  const socials = [
    { Icon: FaFacebookF,  href: "https://www.facebook.com/codefacts", label: "Facebook",    hoverColor: "hover:text-blue-400" },
    { Icon: FaLinkedinIn, href: "https://www.linkedin.com/company/codefacts/",   label: "LinkedIn",    hoverColor: "hover:text-blue-400" },
    { Icon: FaInstagram,  href: "https://www.instagram.com/code_facts__/",       label: "Instagram",   hoverColor: "hover:text-pink-400" },
    { Icon: FaXTwitter,   href: "https://x.com/CODEFACTSIT",               label: "X (Twitter)", hoverColor: "hover:text-white"    },
  ];

  const inputCls = `w-full bg-white border ${theme.border} text-slate-800 placeholder-slate-400 px-3 sm:px-4 py-2.5 sm:py-3 text-[13px] sm:text-sm outline-none ${theme.focusBorder} focus:ring-1 ${theme.ring} transition-all rounded-lg`;

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/10"
      style={{ background: "linear-gradient(135deg, #0c1a3d 0%, #1a1b4b 40%, #0b2e3f 100%)" }}
    >
      <div aria-hidden className="absolute -top-40 -left-20 w-136 sm:w-176 h-136 sm:h-176 bg-blue-400/20 rounded-full blur-3xl animate-mesh" />
      <div aria-hidden className="absolute top-1/4 -right-32 w-lg sm:w-2xl h-128 sm:h-168 bg-cyan-400/15 rounded-full blur-3xl animate-[mesh_34s_ease-in-out_infinite_reverse]" />
      <div aria-hidden className="absolute bottom-0 left-1/3 w-96 sm:w-lg h-96 sm:h-128 bg-rose-500/15 rounded-full blur-3xl animate-blob" />
      <div aria-hidden className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 sm:w-80 h-64 sm:h-80 bg-amber-400/10 rounded-full blur-3xl animate-[blob_30s_ease-in-out_infinite_reverse]" />
      <div aria-hidden className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

      <div className="relative z-10 px-fluid-x py-fluid-y">
        <div className="max-w-4xl mx-auto">

          <div className="text-center mb-8 sm:mb-10">
            <p className="text-[11px] tracking-[2px] uppercase text-teal-300 mb-3">Get in touch</p>
            <h2 className="font-serif text-fluid-h2 font-light text-white leading-tight">
              Let&rsquo;s discuss your{" "}
              <em className="italic text-transparent bg-clip-text bg-linear-to-r from-teal-300 via-cyan-300 to-rose-300">next project</em>
            </h2>
            <p className="mt-3 text-fluid-body text-white/70 max-w-xl mx-auto leading-relaxed">
              Fill in a few details and we&rsquo;ll send you a formal response within 24 hours.
            </p>
          </div>

          {status && (
            <div className={`mb-4 px-4 py-3 rounded-lg text-sm font-medium ${
              status.type === "success"
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-red-50 text-red-600 border border-red-200"
            }`}>
              {status.type === "success" ? "✅ " : "❌ "}{status.message}
            </div>
          )}

          <form onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 bg-white border border-white/20 rounded-2xl p-4 sm:p-6 md:p-8 shadow-2xl shadow-slate-950/40">

            <div className="sm:col-span-2">
              <input name="fullName" value={formData.fullName} onChange={handleChange}
                className={inputCls} placeholder="Full Name *" required />
            </div>

            <div>
              <input name="email" type="email" value={formData.email} onChange={handleChange}
                className={inputCls} placeholder="Email Address *" required />
            </div>

            <div>
              <input
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                value={formData.phone}
                onChange={handlePhoneChange}
                className={inputCls}
                placeholder="Phone Number * (digits only)"
                required
                minLength={7}
                maxLength={15}
                pattern="\d{7,15}"
                title="Digits only, 7-15 digits"
              />
            </div>

            <div className="sm:col-span-2">
              <input name="company" value={formData.company} onChange={handleChange}
                className={inputCls} placeholder="Company Name *" required />
            </div>

            <div className="md:col-span-2 relative">
              <select
                name="requirement"
                value={formData.requirement}
                onChange={handleChange}
                required
                className={`${inputCls} appearance-none pr-10 cursor-pointer ${formData.requirement ? "text-slate-800" : "text-slate-400"}`}
              >
                <option value="" disabled>Select your requirement *</option>
                {REQUIREMENT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="text-slate-800">{opt}</option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
                ▼
              </span>
            </div>

            <div className="sm:col-span-2">
              <textarea name="message" value={formData.message} onChange={handleChange}
                className={`${inputCls} h-24 sm:h-28 resize-none`}
                placeholder="Tell us about your project (optional)" />
            </div>

            <button type="submit" disabled={loading}
              className={`md:col-span-2 ${theme.primary} ${theme.primaryHover} text-white font-bold py-3 text-xs tracking-widest uppercase rounded-lg transition-all shadow-lg ${theme.shadow} disabled:opacity-50 disabled:cursor-not-allowed`}>
              {loading ? "Sending…" : "Send Enquiry"}
            </button>
          </form>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {addresses.map((addr) => (
              <div key={addr.country} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 sm:p-6 hover:border-white/20 transition-all">
                <div className="flex items-center gap-2 mb-3">
                  <h3 className="font-semibold text-white text-base sm:text-lg tracking-wide">{addr.country}</h3>
                </div>
                <p className="text-sm text-white/75 leading-relaxed">{addr.line_1}</p>
                <p className="text-sm text-white/75 leading-relaxed mb-3">{addr.line_2}</p>
                <a href={`tel:${addr.phone}`} className="text-sm text-teal-300 hover:text-teal-200 transition-colors inline-flex items-center gap-1.5">
                  <span aria-hidden>📞</span> {addr.phoneLabel}
                </a>
              </div>
            ))}
          </div>

          <div className="mt-6 text-center">
            <a 
              href={EMAIL_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/80 hover:text-teal-300 transition-colors"
            >
              ✉️ {COMPANY_EMAIL}
            </a>
          </div>

          <div className="mt-10 sm:mt-12 pt-5 sm:pt-6 border-t border-white/15">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <p className="text-xs sm:text-sm text-white/60">
                © CodeFacts 2020 – 2026 ·{" "}
                <Link
                  href="/terms-and-conditions"
                  className="hover:text-teal-300 transition-colors"
                >
                  Terms &amp; Conditions
                </Link>{" "}
                ·{" "}
                <Link
                  href="/privacy-policy"
                  className="hover:text-teal-300 transition-colors"
                >
                  Privacy Policy
                </Link>{" "}
                ·{" "}
                <Link
                  href="/sitemap"
                  className="hover:text-teal-300 transition-colors"
                >
                  Sitemap
                </Link>
              </p>
              <div className="flex items-center gap-4 text-white/50">
                {socials.map(({ Icon, href, label, hoverColor }) => (
                  <a 
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={`${hoverColor} transition-colors`}
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;