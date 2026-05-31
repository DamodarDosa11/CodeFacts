"use client";

import React, { useState } from "react";
import { themes } from "@/components/themes/themes";

const theme = themes.blue;
const hoverTextLight = "hover:text-blue-600";

const COMPANY_EMAIL = "codefactssolutions@gmail.com";
const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${COMPANY_EMAIL}`;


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

// Validation functions (from footer.jsx)
function validatePhone(phone) {
  const v = String(phone || "").trim();
  if (!v) return "Phone number is required.";
  if (!/^\d+$/.test(v)) return "Phone number must contain digits only.";
  if (v.length < 7) return "Phone number is too short (minimum 7 digits).";
  if (v.length > 15) return "Phone number is too long (maximum 15 digits).";
  return null;
}

function validateEmail(email) {
  const v = String(email || "").trim();
  if (!v) return "Email is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
    return "A valid email is required.";
  return null;
}

function validateForm(f) {
  if (!f.fullName?.trim()) return "Full name is required.";
  const ee = validateEmail(f.email);
  if (ee) return ee;
  const pe = validatePhone(f.phone);
  if (pe) return pe;
  if (!f.company?.trim()) return "Company name is required.";
  if (!f.requirement?.trim()) return "Please select a requirement.";
  if (!REQUIREMENT_OPTIONS.includes(f.requirement))
    return "Please select a valid requirement.";
  return null;
}

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    requirement: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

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
      try {
        data = await res.json();
      } catch {}

      if (res.ok && data?.success) {
        setStatus({
          type: "success",
          message:
            "Email sent successfully — we'll get back to you within 24 hours.",
        });
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          company: "",
          requirement: "",
          message: "",
        });
      } else {
        setStatus({
          type: "error",
          message:
            data?.error ||
            `Failed to send (HTTP ${res.status}). Please try again.`,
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



  const inputCls = `w-full bg-white border ${theme.border} text-slate-800 placeholder-slate-400 px-3 sm:px-4 py-2.5 sm:py-3 text-[13px] sm:text-sm outline-none ${theme.focusBorder} focus:ring-1 ${theme.ring} transition-all rounded-lg`;

  return (
    <div className={`${theme.sectionBg} min-h-screen`}>
      <div className="py-8 sm:py-12 md:py-16 lg:py-20 px-fluid-x">
        <div className="max-w-7xl mx-auto">
          <div
            className={`bg-white border ${theme.border} rounded-3xl shadow-xl ${theme.shadow} grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden`}
          >
            <div
              className={`flex flex-col p-5 sm:p-7 md:p-10 border-b lg:border-b-0 lg:border-r ${theme.border}`}
            >
              <h1 className="font-serif text-fluid-h2 font-light text-slate-800 mb-6">
                Let&rsquo;s Connect and Create Something Amazing
              </h1>
              <p className="text-slate-500 leading-relaxed mb-10 max-w-md">
                Thank you for your interest in connecting with our Sales &amp;
                Marketing Department. We are here to assist you with any
                inquiries, collaboration opportunities, or information you may
                need. Whether you&rsquo;re a potential client, partner, or
                simply looking to learn more about our products or services,
                we&rsquo;re eager to assist you.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-4 md:gap-10">
                <div className="flex flex-col">
                  <h3
                    className={`text-[11px] tracking-[2px] uppercase ${theme.text} mb-2`}
                  >
                    For Sales
                  </h3>
                  <a
                    href={GMAIL_COMPOSE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${theme.textDark} ${hoverTextLight} font-medium cursor-pointer transition-colors text-sm`}
                  >
                    {COMPANY_EMAIL}
                  </a>
                  <p className="text-slate-500 text-sm mt-1">
                    +91-8121007159 (India)
                  </p>
                </div>
              </div>
              <p className="text-slate-400 text-xs mt-auto pt-10 tracking-wide">
                ✉️ Quick replies · We respond within 24 hours
              </p>
            </div>

            <div className={`p-5 sm:p-7 md:p-10 ${theme.backgroundLight}`}>
              {status && (
                <div
                  className={`mb-4 px-4 py-3 rounded-lg text-sm font-medium ${
                    status.type === "success"
                      ? `${theme.background} ${theme.textDark} border ${theme.border}`
                      : "bg-red-50 text-red-600 border border-red-200"
                  }`}
                >
                  {status.type === "success" ? "✅ " : "❌ "}
                  {status.message}
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4"
              >
                <div className="sm:col-span-2">
                  <input
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={inputCls}
                    placeholder="Full Name *"
                    required
                  />
                </div>

                <div>
                  <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputCls}
                    placeholder="Email Address *"
                    required
                  />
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
                  <input
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className={inputCls}
                    placeholder="Company Name *"
                    required
                  />
                </div>

                <div className="md:col-span-2 relative">
                  <select
                    name="requirement"
                    value={formData.requirement}
                    onChange={handleChange}
                    required
                    className={`${inputCls} appearance-none pr-10 cursor-pointer ${formData.requirement ? "text-slate-800" : "text-slate-400"}`}
                  >
                    <option value="" disabled>
                      Select your requirement *
                    </option>
                    {REQUIREMENT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="text-slate-800">
                        {opt}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs">
                    ▼
                  </span>
                </div>

                <div className="sm:col-span-2">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className={`${inputCls} h-24 sm:h-28 resize-none`}
                    placeholder="Tell us about your project (optional)"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={`md:col-span-2 ${theme.primary} ${theme.primaryHover} text-white font-bold py-3 text-xs tracking-widest uppercase rounded-lg transition-all shadow-lg ${theme.shadow} disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {loading ? "Sending…" : "Send Enquiry"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;