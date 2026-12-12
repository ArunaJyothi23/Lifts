"use client";

import React from "react";
import { usePageCms } from "@/lib/usePageCms";

const FALLBACK_TERMS_SECTIONS = [
  {
    heading: "1. Engineering & Compliance Standards",
    body: "All elevator equipment manufactured, supplied, and installed by Vision Lifts & Solutions is engineered in strict accordance with Bureau of Indian Standards (BIS) IS 14665 (Parts 1 through 5) and National Building Code of India (NBC 2016) elevator safety guidelines.",
  },
  {
    heading: "2. Site Feasibility & Civil Responsibilities",
    body: "Free site surveys provide preliminary dimensional advice and technical feasibility. The client or project builder is responsible for the civil shaft, pit depth, overhead headroom, three-phase power supply, and machine room ventilation per agreed dimensional layouts prior to elevator erection.",
  },
  {
    heading: "3. Annual Maintenance Contracts (AMC)",
    body: "Routine AMC service terms, visit intervals, breakdown response hours, and covered replacement parts are defined specifically in the executed service agreement. Breakdown dispatch operates 24/7 across Telangana.",
  },
  {
    heading: "4. Applicable Jurisdiction",
    body: "All commercial agreements and warranty stipulations are governed by the laws of India and subject to the exclusive jurisdiction of the competent courts in Karimnagar, Telangana.",
  },
];

export default function TermsPage() {
  const cms = usePageCms("/terms", {
    badgeText: "VISION LIFTS & SOLUTIONS / LEGAL",
    heroTitle: "Terms & Conditions",
    heroSubtitle: "Engineering standards, site survey conditions, and service agreements.",
    sections: FALLBACK_TERMS_SECTIONS,
  });

  const sections =
    cms.sections && cms.sections.length > 0 ? cms.sections : FALLBACK_TERMS_SECTIONS;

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
        </div>
      </div>
    </div>
  );
}
