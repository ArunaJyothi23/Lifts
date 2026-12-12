"use client";

import React from "react";
import { COMPANY_INFO } from "@/data/siteData";
import { usePageCms } from "@/lib/usePageCms";

const FALLBACK_SECTIONS = [
  {
    heading: "1. Information We Collect",
    body: "When you submit an enquiry through our Quote Request, Book a Site Survey, Service Ticket, or B2B Bulk Enquiry forms, we collect information including your name, contact phone number, email address, building location, and technical lift requirements.",
  },
  {
    heading: "2. How We Use Your Information",
    body: "Your information is exclusively utilized for: preparing accurate engineering proposals, civil shaft recommendations, and commercial estimates; scheduling on-site physical inspections by our elevator specialists; coordinating preventative maintenance visits and 24/7 breakdown dispatch; and communicating via phone, WhatsApp, or email per your indicated preference.",
  },
  {
    heading: "3. Zero-Spam & Non-Disclosure Commitment",
    body: "Vision Lifts & Solutions does not sell, rent, lease, or distribute customer details to third-party marketing companies. Data is restricted to engineering, installation, and maintenance operations.",
  },
  {
    heading: "4. Contact & Inquiries",
    body: "For data privacy inquiries or to update your registered contact details, please reach our Karimnagar HQ at 0-5-240, Kisan Nagar, Near Surya Paper, Karimnagar, Telangana – 505001 or call +91 9700 123 878.",
  },
];

export default function PrivacyPolicyPage() {
  const cms = usePageCms("/privacy-policy", {
    badgeText: "VISION LIFTS & SOLUTIONS / LEGAL",
    heroTitle: "Privacy Policy",
    heroSubtitle: "Last Updated: October 2026 · Demonstrating commitment to client data integrity.",
    sections: FALLBACK_SECTIONS,
  });

  const sections = cms.sections && cms.sections.length > 0 ? cms.sections : FALLBACK_SECTIONS;

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0f172a] pt-6 sm:pt-8 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#863078] mb-2">
            {cms.badgeText}
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {cms.heroTitle}
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-600">
            {cms.heroSubtitle}
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xs space-y-8 text-xs sm:text-sm text-slate-700 leading-relaxed">
          {sections.map((sec, idx) => (
            <section key={idx} className="space-y-3">
              <h2 className="text-base font-bold text-slate-900">{sec.heading}</h2>
              <p className="whitespace-pre-line">{sec.body}</p>
            </section>
          ))}

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-xs">
            <div className="font-bold text-slate-900">{COMPANY_INFO.name}</div>
            <div>0-5-240, Kisan Nagar, Near Surya Paper, Karimnagar, Telangana – 505001</div>
            <div>Email: {COMPANY_INFO.email} · Phone: {COMPANY_INFO.phone}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
