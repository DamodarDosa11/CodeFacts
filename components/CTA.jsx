"use client";
import { useState } from "react";
import { pad } from "./themes/pad";

const WHATSAPP_NUMBER = "916301928498";

const initialForm = {
  fullName: "",
  mobile: "",
  company: "",
  category: "",
  message: "",
};

const CTA = ({ eyebrow, title, description, theme }) => {
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const { fullName, mobile, company, category, message } = formData;

      const lines = [
        "*New Enquiry from CodeFacts Website*",
        "",
        `*Name:* ${fullName}`,
        `*Mobile:* ${mobile}`,
        `*Company:* ${company}`,
        `*Category:* ${category}`,
      ];

      if (message && message.trim()) {
        lines.push("", "*Message:*", message);
      }

      const text = encodeURIComponent(lines.join("\n"));
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");

      setStatus({
        type: "success",
        message: "Opening WhatsApp… please send the pre-filled message to complete your enquiry.",
      });

      setFormData(initialForm);
    } catch (err) {
      setStatus({
        type: "error",
        message: `Could not open WhatsApp: ${err.message}`,
      });
    } finally {
      setLoading(false);
    }
  };

  const inputCls = `w-full bg-white border ${theme.border} ${theme.focusBorder} ${theme.ring} text-slate-800 placeholder-slate-400 px-3 sm:px-4 py-2.5 sm:py-3 text-sm outline-none focus:ring-1 transition-all rounded-lg`;

  return (
    <section
      id="contact"
      className={`bg-linear-to-br ${theme.light} ${pad} py-fluid-y text-center relative overflow-hidden`}
    >
      <div className="relative z-10 max-w-2xl xl:max-w-3xl mx-auto">
        <p className={`text-[10px] sm:text-xs tracking-widest uppercase ${theme.text} mb-3 sm:mb-4`}>
          {eyebrow}
        </p>
        <h2 className="font-serif text-fluid-h1 font-light text-slate-800 leading-tight mb-4 sm:mb-5">
          {title}
        </h2>
        <p className="text-slate-500 text-fluid-body leading-relaxed mb-8 sm:mb-10 md:mb-12">
          {description}
        </p>

        {status && (
          <div
            className={`mb-4 sm:mb-6 px-4 py-3 rounded-lg text-sm font-medium ${
              status.type === "success"
                ? "bg-green-50 text-green-700 border border-green-300"
                : "bg-red-50 text-red-600 border border-red-200"
            }`}
          >
            {status.type === "success" ? "✅ " : "❌ "}
            {status.message}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-left"
        >
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className={`${inputCls} sm:col-span-2`}
            placeholder="Full Name *"
            required
          />
          <input
            type="text"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            className={inputCls}
            placeholder="WhatsApp / Mobile *"
            required
          />
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            className={inputCls}
            placeholder="Company *"
            required
          />
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className={`${inputCls} sm:col-span-2`}
            required
          >
            <option value="">Category *</option>
            <option value="Internet of Things">Internet of Things</option>
            <option value="Web Development">Web Development</option>
            <option value="Mobile App Development">Mobile App Development</option>
            <option value="SaaS Product">SaaS Product</option>
            <option value="Digital Marketing">Digital Marketing</option>
          </select>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            className={`${inputCls} h-24 sm:h-28 resize-none sm:col-span-2`}
            placeholder="Tell us about your project (optional)"
          />
          <button
            type="submit"
            disabled={loading}
            className={`sm:col-span-2 w-full ${theme.primary} ${theme.primaryHover} text-white px-6 sm:px-7 py-3 sm:py-3.5 text-xs font-bold tracking-widest uppercase rounded-lg transition-all shadow-xl ${theme.shadow} disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {loading ? "Opening WhatsApp…" : "Send via WhatsApp"}
          </button>
        </form>

        <p className="text-slate-400 text-[11px] sm:text-xs mt-4 sm:mt-5 tracking-wide leading-relaxed">
          💬 Submits via WhatsApp · Quick replies · We respond within 24 hours
        </p>
      </div>
    </section>
  );
};

export default CTA;