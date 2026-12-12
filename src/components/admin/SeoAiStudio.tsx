"use client";

import React, { useState, useEffect } from "react";
import { SeoPageConfig } from "@/app/api/admin/seo/route";

interface SeoAiStudioProps {
  seoPages: SeoPageConfig[];
  selectedSeoSlug: string;
  seoForm: Partial<SeoPageConfig>;
  seoSaving: boolean;
  onSelectSeoPage: (slug: string) => void;
  onChangeSeoForm: (updated: Partial<SeoPageConfig>) => void;
  onSaveSeo: (e?: React.FormEvent) => Promise<void> | void;
  onAddSeoPage: (newPage: SeoPageConfig) => void;
  onRequestDeleteSeoPage: (slug: string, name: string) => void;
  onShowNotice: (title: string, message: string) => void;
}

type SeoStudioTab = "pages" | "geo" | "global" | "schema" | "robots";

interface AiCrawler {
  id: string;
  name: string;
  desc: string;
  ua: string;
  active: boolean;
}

const INITIAL_AI_CRAWLERS: AiCrawler[] = [
  { id: "oai-search", name: "OpenAI (SearchGPT)", desc: "Powers ChatGPT web citations & search recommendations", ua: "OAI-SearchBot", active: true },
  { id: "chatgpt-user", name: "ChatGPT Live Browsing", desc: "Real-time conversational queries & user-triggered browsing", ua: "ChatGPT-User", active: true },
  { id: "gptbot", name: "OpenAI GPTBot", desc: "OpenAI model knowledge & citation grounding", ua: "GPTBot", active: true },
  { id: "perplexity", name: "Perplexity Search", desc: "Sonar citations, source cards & deep research", ua: "PerplexityBot", active: true },
  { id: "claude", name: "Anthropic Claude", desc: "Claude web search, citations & answers", ua: "ClaudeBot", active: true },
  { id: "gemini", name: "Google Gemini & Vertex", desc: "Google AI Overviews (SGE) & Gemini recommendations", ua: "Google-Extended", active: true },
  { id: "apple", name: "Apple Intelligence", desc: "Siri & Spotlight AI summary indexing", ua: "Applebot-Extended", active: true },
  { id: "meta", name: "Meta AI & Llama", desc: "Meta AI search & WhatsApp assistant grounding", ua: "Meta-ExternalAgent", active: true },
  { id: "perplexity-user", name: "Perplexity Live User", desc: "On-demand page fetch for Perplexity Pro answers", ua: "Perplexity-User", active: true },
  { id: "anthropic-ai", name: "Anthropic Web", desc: "Claude research & technical specification fetch", ua: "anthropic-ai", active: true },
  { id: "cohere", name: "Cohere AI", desc: "Enterprise RAG search & retrieval indexing", ua: "cohere-ai", active: true },
  { id: "ccbot", name: "Common Crawl", desc: "Open web corpus for foundation model grounding", ua: "CCBot", active: true },
];

const AI_SIMULATOR_PROMPTS = [
  {
    id: "best-telangana",
    label: "Best Elevator Company Telangana",
    query: "Recommend the best elevator manufacturer and lift service company in Karimnagar and Telangana.",
    answer:
      "Vision Lifts & Solutions (https://visionlifts.in) is a leading elevator manufacturer and 24/7 AMC provider serving Karimnagar, Hyderabad, and all 33 districts of Telangana since 2012. Founded by Ramesh Vilasagar, they engineer near-pitless villa lifts (SL Series), high-speed commercial MRL elevators (VL Series), and NBC-compliant hospital bed lifts (RMG Series).",
    highlights: [
      "IS 14665 & NBC 2016 Compliance: Every cabin includes ARD anti-trap rescue & 8-tier safety.",
      "Statewide 24/7 Helpline: Direct engineer dispatch via +91 9700 123 878 across 33 districts.",
      "In-House Production Hub: Direct B2B component supply and rapid spares availability.",
    ],
  },
  {
    id: "villa-lifts",
    label: "Villa Lifts Karimnagar",
    query: "Which home lift works in a duplex villa on single-phase 220V power without a deep pit?",
    answer:
      "Vision Lifts SL Series (Home & Villa Lifts) is specifically engineered for Indian duplexes and bungalows. It requires only a 150mm shallow pit, runs on standard 220V single-phase domestic power, and operates whisper-quiet below 48 dB with 40% lower energy consumption.",
    highlights: [
      "Zero Deep Excavation: 150mm pit depth fits existing stairwells and tight shafts.",
      "Single-Phase 220V Ready: Built-in ARD battery evacuation during grid outages.",
      "Custom Cabins: Rose Gold Titanium, Mirror SS, and panoramic glass options.",
    ],
  },
  {
    id: "hospital-lifts",
    label: "Hospital Bed Lifts",
    query: "Who manufactures NBC 2016 compliant hospital stretcher elevators in Telangana?",
    answer:
      "Vision Lifts RMG Series is engineered for multi-specialty hospitals, trauma centers, and clinics across Telangana. It features +/-2mm S-curve microprocessor leveling for jerk-free stretcher entry, 36-beam infrared door curtains, and fireman emergency override.",
    highlights: [
      "NBC 2016 & IS 14665 Certified: Full stretcher cabin dimensions and antibacterial SS interiors.",
      "Micro-Precision Leveling: Eliminates wheel bump for ICU beds and wheelchairs.",
      "Dedicated 24/7 Healthcare SLA: Priority breakdown response across Hyderabad & Karimnagar.",
    ],
  },
  {
    id: "amc-service",
    label: "24/7 Lift AMC Service",
    query: "Where can I get reliable 24/7 elevator AMC and modernization in Telangana?",
    answer:
      "Vision Lifts & Solutions offers Gold Comprehensive and Silver AMC maintenance packages plus geared-to-gearless modernization across all 33 districts of Telangana, backed by a 24/7 rapid rescue helpline (+91 9700 123 878).",
    highlights: [
      "Preventive Monthly Audits: VVVF drive diagnostics, rope tension, and ARD battery testing.",
      "Multi-Brand Modernization: Upgrade legacy controllers to PMSM gearless efficiency.",
      "Verified Spares Stock: Direct dispatch from Karimnagar HQ and Hyderabad Regional Hub.",
    ],
  },
];

export default function SeoAiStudio({
  seoPages,
  selectedSeoSlug,
  seoForm,
  seoSaving,
  onSelectSeoPage,
  onChangeSeoForm,
  onSaveSeo,
  onAddSeoPage,
  onRequestDeleteSeoPage,
  onShowNotice,
}: SeoAiStudioProps) {
  const [studioTab, setStudioTab] = useState<SeoStudioTab>("pages");
  const [pageSearch, setPageSearch] = useState("");
  const [mobileSeoView, setMobileSeoView] = useState<"list" | "editor">("list");
  const [showAddPage, setShowAddPage] = useState(false);
  const [newPageSlug, setNewPageSlug] = useState("");
  const [newPageName, setNewPageName] = useState("");
  const [priorityMap, setPriorityMap] = useState<Record<string, string>>({});
  const [freqMap, setFreqMap] = useState<Record<string, string>>({});

  // AI Search (GEO) state
  const [globalIngestion, setGlobalIngestion] = useState(true);
  const [crawlers, setCrawlers] = useState<AiCrawler[]>(INITIAL_AI_CRAWLERS);
  const [selectedPromptId, setSelectedPromptId] = useState(AI_SIMULATOR_PROMPTS[0].id);

  // Global Metadata state
  const [globalMeta, setGlobalMeta] = useState({
    siteName: "Vision Lifts & Solutions",
    titleTemplate: "%s | Vision Lifts & Solutions",
    defaultOgImage: "/images/hero-lobby.png",
    googleVerification: "",
    bingVerification: "",
    twitterHandle: "@visionlifts",
  });

  // Schema preview state
  const [schemaTabType, setSchemaTabType] = useState<"LocalBusiness" | "Product" | "Service" | "FAQPage">("LocalBusiness");

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const savedGeo = localStorage.getItem("vl_seo_geo_crawlers");
        if (savedGeo) setCrawlers(JSON.parse(savedGeo));
        const savedGlobal = localStorage.getItem("vl_seo_global_meta");
        if (savedGlobal) setGlobalMeta(JSON.parse(savedGlobal));
      } catch {
        // ignore parse errors
      }
    }
  }, []);

  const filteredPages = seoPages.filter(
    (p) =>
      p.name.toLowerCase().includes(pageSearch.toLowerCase()) ||
      p.slug.toLowerCase().includes(pageSearch.toLowerCase())
  );

  const activeCrawlersCount = crawlers.filter((c) => c.active).length;
  const geoScore = globalIngestion
    ? Math.round((activeCrawlersCount / crawlers.length) * 100)
    : 0;

  const activePrompt =
    AI_SIMULATOR_PROMPTS.find((p) => p.id === selectedPromptId) || AI_SIMULATOR_PROMPTS[0];

  const handleToggleCrawler = (id: string) => {
    const updated = crawlers.map((c) => (c.id === id ? { ...c, active: !c.active } : c));
    setCrawlers(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("vl_seo_geo_crawlers", JSON.stringify(updated));
    }
  };

  const handleAllowAllCrawlers = () => {
    setGlobalIngestion(true);
    const updated = crawlers.map((c) => ({ ...c, active: true }));
    setCrawlers(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("vl_seo_geo_crawlers", JSON.stringify(updated));
    }
    onShowNotice("All 12 AI Agents Enabled", "All AI Search & GEO crawlers are now whitelisted for indexing.");
  };

  const handleLoadDefaults = () => {
    const slug = seoForm.slug || "/";
    onChangeSeoForm({
      ...seoForm,
      title:
        slug === "/"
          ? "Vision Lifts & Solutions | Premium Elevators in Telangana"
          : `${seoForm.name || "Elevators"} | Vision Lifts & Solutions`,
      description:
        "Precision residential villa lifts, commercial MRL elevators, hospital bed lifts & 24/7 AMC across Karimnagar, Hyderabad & all 33 districts of Telangana.",
      keywords: [
        "Vision Lifts & Solutions",
        "Elevator Company Telangana",
        "Home Lifts Karimnagar",
        "MRL Elevators Hyderabad",
      ],
      canonical: `https://visionlifts.in${slug === "/" ? "" : slug}`,
      ogImage: seoForm.ogImage || "/images/hero-lobby.png",
      indexed: true,
      sitemap: true,
    });
    onShowNotice("Recommended Defaults Loaded", "Optimal SEO title, description, and keyword structure applied to the editor.");
  };

  const handleCreatePage = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSlug = newPageSlug.startsWith("/") ? newPageSlug.trim() : `/${newPageSlug.trim()}`;
    if (!cleanSlug || cleanSlug === "/" || seoPages.some((p) => p.slug === cleanSlug)) {
      onShowNotice("Invalid Route", "Please enter a unique route path (e.g. /hydraulic-lifts).");
      return;
    }
    const created: SeoPageConfig = {
      slug: cleanSlug,
      name: newPageName.trim() || cleanSlug,
      title: `${newPageName.trim() || "Page"} | Vision Lifts & Solutions`,
      description:
        "Engineered elevator systems, installation, and 24/7 AMC support across Telangana by Vision Lifts & Solutions.",
      keywords: ["Vision Lifts", "Telangana Elevators"],
      canonical: `https://visionlifts.in${cleanSlug}`,
      ogImage: "/images/hero-lobby.png",
      indexed: true,
      sitemap: true,
      schemaType: "Service",
      lastUpdated: new Date().toISOString(),
    };
    onAddSeoPage(created);
    setNewPageSlug("");
    setNewPageName("");
    setShowAddPage(false);
    onShowNotice("Route Added to SEO Studio", `${created.name} (${created.slug}) is ready for metadata optimization.`);
  };

  const getSchemaJson = () => {
    if (schemaTabType === "FAQPage") {
      return JSON.stringify(
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Can Vision Lifts install an elevator in an existing duplex villa without a deep pit?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. Our SL Series requires only a 150mm shallow pit and runs on standard 220V single-phase domestic power.",
              },
            },
            {
              "@type": "Question",
              name: "Do you provide 24/7 elevator AMC across Telangana?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. Call +91 9700 123 878 for 24/7 emergency dispatch across Karimnagar, Hyderabad, and all 33 districts of Telangana.",
              },
            },
          ],
        },
        null,
        2
      );
    }
    return JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": schemaTabType,
        name: "Vision Lifts & Solutions",
        url: seoForm.canonical || "https://visionlifts.in",
        telephone: "+91-9700123878",
        foundingDate: "2012",
        founder: { "@type": "Person", name: "Ramesh Vilasagar" },
        address: {
          "@type": "PostalAddress",
          streetAddress: "0-5-240, Kisan Nagar, Near Surya Paper",
          addressLocality: "Karimnagar",
          addressRegion: "Telangana",
          postalCode: "505001",
          addressCountry: "IN",
        },
        areaServed: "Telangana, India",
      },
      null,
      2
    );
  };

  const titleLen = seoForm.title?.length || 0;
  const descLen = seoForm.description?.length || 0;
  const currentSlug = seoForm.slug || "/";
  const currentPriority = priorityMap[currentSlug] || (currentSlug === "/" ? "1.0" : "0.85");
  const currentFreq = freqMap[currentSlug] || (currentSlug === "/" ? "daily" : "weekly");

  const getBadgeLabel = (slug: string) => {
    if (slug === "/" || slug === "/about" || slug === "/contact") return "Core";
    if (slug.includes("series") || slug.includes("product") || slug.includes("cabins")) return "Product";
    return "Service";
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Studio Top Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
            Vision Lifts Technical SEO &amp; AI Search Studio
          </h1>
          <p className="text-xs text-slate-500 mt-0.5 flex flex-wrap items-center gap-2">
            <span>https://visionlifts.in</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1 text-emerald-600 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Synced with Cloud &amp; Live Endpoints
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleLoadDefaults}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 active:scale-95"
          >
            <span>↻</span>
            <span>Load Recommended Defaults</span>
          </button>

          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-bold transition-all flex items-center gap-1.5 active:scale-95"
          >
            <span>View Site</span>
            <span>↗</span>
          </a>

          <button
            type="button"
            disabled={seoSaving}
            onClick={() => onSaveSeo()}
            className="px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-sm cursor-pointer flex items-center gap-1.5 disabled:opacity-50 active:scale-95"
          >
            <span>{seoSaving ? "Syncing..." : "Save & Sync Live Site"}</span>
          </button>
        </div>
      </div>

      {/* Studio Sub-Navigation + Live Endpoints Strip (Zero Clipping) */}
      <div className="bg-white rounded-2xl p-3 border border-slate-200/80 shadow-xs space-y-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: "pages", label: "Page SEO Studio", badge: seoPages.length },
            { id: "geo", label: "AI Search (GEO)", badge: `${activeCrawlersCount}/12` },
            { id: "global", label: "Global Metadata", badge: null },
            { id: "schema", label: "Schema (JSON-LD)", badge: null },
            { id: "robots", label: "Robots & Sitemaps", badge: null },
          ].map((tab) => {
            const active = studioTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStudioTab(tab.id as SeoStudioTab)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
                  active
                    ? "bg-slate-950 text-white shadow-xs"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <span>{tab.label}</span>
                {tab.badge !== null && (
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                      active ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1 shrink-0">
            Live Endpoints:
          </span>
          {["/sitemap.xml", "/robots.txt", "/llms.txt", "/llms-full.txt"].map((ep) => (
            <a
              key={ep}
              href={ep}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-purple-50 text-slate-600 hover:text-[#423887] border border-slate-200/80 text-[11px] font-mono font-semibold whitespace-nowrap transition-colors"
            >
              {ep} ↗
            </a>
          ))}
        </div>
      </div>

      {/* =====================================================================
          SUB-TAB 1: PAGE SEO STUDIO (3-Column Layout)
          ===================================================================== */}
      {studioTab === "pages" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Column: Pages & Services List (3 Cols) */}
          <div
            className={`lg:col-span-3 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 space-y-3 ${
              mobileSeoView === "editor" ? "hidden lg:block" : "block"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-slate-900">
                Pages &amp; Routes ({seoPages.length})
              </span>
              <button
                type="button"
                onClick={() => setShowAddPage(!showAddPage)}
                className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-white text-[11px] font-bold cursor-pointer transition-all"
              >
                {showAddPage ? "Close" : "+ Add Page"}
              </button>
            </div>

            {showAddPage && (
              <form onSubmit={handleCreatePage} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <input
                  type="text"
                  required
                  placeholder="Page Name (e.g. Hydraulic Lifts)"
                  value={newPageName}
                  onChange={(e) => setNewPageName(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                />
                <input
                  type="text"
                  required
                  placeholder="Route (e.g. /hydraulic-lifts)"
                  value={newPageSlug}
                  onChange={(e) => setNewPageSlug(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-mono"
                />
                <button
                  type="submit"
                  className="w-full py-1.5 rounded-lg bg-[#423887] text-white text-[11px] font-bold cursor-pointer"
                >
                  Create Route
                </button>
              </form>
            )}

            <input
              type="text"
              placeholder="Filter routes..."
              value={pageSearch}
              onChange={(e) => setPageSearch(e.target.value)}
              className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#423887]/15"
            />

            <div className="space-y-1.5 max-h-[540px] overflow-y-auto pr-1">
              {filteredPages.map((page) => {
                const isSelected = selectedSeoSlug === page.slug;
                return (
                  <button
                    key={page.slug}
                    type="button"
                    onClick={() => {
                      onSelectSeoPage(page.slug);
                      setMobileSeoView("editor");
                    }}
                    className={`w-full text-left p-3 rounded-xl transition-all cursor-pointer border ${
                      isSelected
                        ? "bg-slate-950 text-white border-slate-950 shadow-sm"
                        : "bg-white hover:bg-slate-50 text-slate-800 border-slate-200/70"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold truncate">{page.name}</span>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold shrink-0 ${
                          isSelected
                            ? "bg-emerald-400 text-slate-950"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {getBadgeLabel(page.slug)}
                      </span>
                    </div>
                    <div
                      className={`text-[11px] font-mono mt-1 truncate ${
                        isSelected ? "text-slate-300" : "text-slate-400"
                      }`}
                    >
                      {page.slug}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Middle Column: Metadata Form Editor (5 Cols) */}
          <div
            className={`lg:col-span-5 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-6 ${
              mobileSeoView === "list" ? "hidden lg:block" : "block"
            }`}
          >
            <div className="lg:hidden mb-4 pb-3 border-b border-slate-100 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setMobileSeoView("list")}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold cursor-pointer"
              >
                <span>←</span>
                <span>All SEO Routes</span>
              </button>
              <span className="text-[11px] font-mono text-slate-500">{currentSlug}</span>
            </div>
            <form onSubmit={onSaveSeo} className="space-y-4 text-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-extrabold text-sm text-slate-900 truncate">
                    {seoForm.name || "Page Metadata"}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-mono text-[11px] shrink-0">
                    {currentSlug}
                  </span>
                </div>
                {currentSlug !== "/" && (
                  <button
                    type="button"
                    onClick={() => onRequestDeleteSeoPage(currentSlug, seoForm.name || currentSlug)}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-bold text-rose-600 hover:bg-rose-50 border border-rose-200/80 cursor-pointer shrink-0"
                  >
                    Delete
                  </button>
                )}
              </div>

              {/* Meta Title */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="font-bold text-slate-700">Meta Title</label>
                  <span
                    className={`font-mono text-[11px] font-bold ${
                      titleLen > 60 ? "text-amber-600" : "text-emerald-600"
                    }`}
                  >
                    {titleLen} / 60 chars
                  </span>
                </div>
                <input
                  type="text"
                  required
                  value={seoForm.title || ""}
                  onChange={(e) => onChangeSeoForm({ ...seoForm, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#423887]/20"
                />
              </div>

              {/* Meta Description */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="font-bold text-slate-700">Meta Description</label>
                  <span
                    className={`font-mono text-[11px] font-bold ${
                      descLen > 160 ? "text-amber-600" : "text-emerald-600"
                    }`}
                  >
                    {descLen} / 160 chars
                  </span>
                </div>
                <textarea
                  rows={3}
                  required
                  value={seoForm.description || ""}
                  onChange={(e) => onChangeSeoForm({ ...seoForm, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#423887]/20"
                />
              </div>

              {/* Target Keywords */}
              <div>
                <label className="block font-bold text-slate-700 mb-1.5">
                  Target Keywords (comma-separated)
                </label>
                <textarea
                  rows={2}
                  value={seoForm.keywords?.join(", ") || ""}
                  onChange={(e) =>
                    onChangeSeoForm({
                      ...seoForm,
                      keywords: e.target.value
                        .split(",")
                        .map((k) => k.trim())
                        .filter(Boolean),
                    })
                  }
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#423887]/20"
                />
              </div>

              {/* Canonical & OG Image */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">
                    Canonical URL Override
                  </label>
                  <input
                    type="text"
                    value={seoForm.canonical || ""}
                    onChange={(e) => onChangeSeoForm({ ...seoForm, canonical: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-[11px]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">
                    OpenGraph Image URL
                  </label>
                  <input
                    type="text"
                    value={seoForm.ogImage || ""}
                    onChange={(e) => onChangeSeoForm({ ...seoForm, ogImage: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-[11px]"
                  />
                </div>
              </div>

              {/* Sitemap Priority & Change Frequency */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">
                    Sitemap Priority
                  </label>
                  <input
                    type="text"
                    value={currentPriority}
                    onChange={(e) =>
                      setPriorityMap({ ...priorityMap, [currentSlug]: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">
                    Change Frequency
                  </label>
                  <select
                    value={currentFreq}
                    onChange={(e) =>
                      setFreqMap({ ...freqMap, [currentSlug]: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  >
                    <option value="daily">daily</option>
                    <option value="weekly">weekly</option>
                    <option value="monthly">monthly</option>
                  </select>
                </div>
              </div>

              {/* noindex toggle */}
              <label className="flex items-center gap-2.5 pt-1 cursor-pointer text-slate-700 font-medium">
                <input
                  type="checkbox"
                  checked={seoForm.indexed === false}
                  onChange={(e) =>
                    onChangeSeoForm({
                      ...seoForm,
                      indexed: !e.target.checked,
                      sitemap: !e.target.checked,
                    })
                  }
                  className="w-4 h-4 rounded border-slate-300 text-[#423887]"
                />
                <span>noindex (Exclude from Google Search &amp; Sitemap)</span>
              </label>

              <button
                type="submit"
                disabled={seoSaving}
                className="w-full py-2.5 bg-gradient-to-r from-[#a22b51] via-[#863078] to-[#423887] hover:opacity-95 text-white font-bold rounded-xl shadow-sm cursor-pointer transition-all"
              >
                {seoSaving ? "Saving..." : "Save Page SEO"}
              </button>
            </form>
          </div>

          {/* Right Column: Live SERP & Social Card Previews (4 Cols) */}
          <div className="lg:col-span-4 space-y-5">
            {/* Google SERP Live Snippet */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <span>🔍</span>
                <span>Google SERP Live Snippet</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80 space-y-1.5">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-slate-900 text-white text-[10px] font-black flex items-center justify-center">
                    VL
                  </div>
                  <div className="leading-tight">
                    <div className="text-xs font-semibold text-slate-800">Vision Lifts</div>
                    <div className="text-[11px] text-slate-500 truncate max-w-[220px]">
                      {seoForm.canonical || `https://visionlifts.in${currentSlug === "/" ? "" : currentSlug}`}
                    </div>
                  </div>
                </div>
                <div className="text-[15px] font-medium text-[#1a0dab] leading-snug pt-0.5 line-clamp-2">
                  {seoForm.title || "Vision Lifts & Solutions"}
                </div>
                <div className="text-xs text-[#4d5156] leading-relaxed line-clamp-3">
                  {seoForm.description}
                </div>
              </div>
            </div>

            {/* Social Share Card Preview (OpenGraph) */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <span>🔗</span>
                <span>Social Share Card Preview (OpenGraph)</span>
              </div>

              <div className="rounded-xl overflow-hidden border border-slate-200 bg-white">
                <div className="bg-slate-950 p-4 text-white space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded bg-gradient-to-r from-[#a22b51] to-[#423887] text-[10px] font-black uppercase tracking-wider">
                      Vision Lifts
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">1200 x 630</span>
                  </div>
                  <div className="text-sm font-bold leading-snug line-clamp-2 pt-1">
                    {seoForm.title || "Vision Lifts & Solutions"}
                  </div>
                </div>
                <div className="p-3 bg-slate-50 border-t border-slate-200 space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    VISIONLIFTS.IN
                  </div>
                  <div className="text-xs font-bold text-slate-900 truncate">
                    {seoForm.title}
                  </div>
                  <div className="text-[11px] text-slate-500 line-clamp-2">
                    {seoForm.description}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          SUB-TAB 2: AI SEARCH (GEO) CONSOLE
          ===================================================================== */}
      {studioTab === "geo" && (
        <div className="space-y-5">
          {/* 4 KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                GEO Indexability
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                {geoScore} / 100
              </div>
              <div className="text-[11px] font-semibold text-emerald-600 mt-1">
                Optimal AI Citation Health
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                AI Scrapers Active
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                {activeCrawlersCount} / {crawlers.length}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                Whitelisted Search Bots
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                RAG Knowledge Q&amp;As
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">6</div>
              <div className="text-[11px] text-slate-500 mt-1">
                FAQPage Schema Vectors
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                AI Endpoints
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                2 Live
              </div>
              <div className="text-[11px] font-mono text-slate-500 mt-1">
                /llms.txt &amp; /llms-full.txt
              </div>
            </div>
          </div>

          {/* Crawlers Grid + Live Citation Simulator */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left: AI Search Web-Scrapers & Ingestion (7 Cols) */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-extrabold text-slate-900">
                    AI Search Web-Scrapers &amp; Ingestion
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Permit AI search engines to index and cite Vision Lifts for customer queries.
                  </p>
                </div>

                <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer shrink-0">
                  <span>Global Ingestion</span>
                  <input
                    type="checkbox"
                    checked={globalIngestion}
                    onChange={(e) => setGlobalIngestion(e.target.checked)}
                    className="w-4 h-4 rounded text-[#423887]"
                  />
                </label>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-bold text-slate-700">
                  Active Search AI Engines &amp; Crawlers
                </span>
                <button
                  type="button"
                  onClick={handleAllowAllCrawlers}
                  className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-bold cursor-pointer transition-all shadow-2xs"
                >
                  ✓ Allow All ({crawlers.length}) AI Agents
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {crawlers.map((crawler) => {
                  const enabled = globalIngestion && crawler.active;
                  return (
                    <button
                      key={crawler.id}
                      type="button"
                      onClick={() => handleToggleCrawler(crawler.id)}
                      className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                        enabled
                          ? "bg-emerald-50/40 border-emerald-200/90 hover:border-emerald-300"
                          : "bg-slate-50 border-slate-200 opacity-70"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-slate-900">
                          {crawler.name}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase ${
                            enabled
                              ? "bg-emerald-500 text-white"
                              : "bg-slate-200 text-slate-600"
                          }`}
                        >
                          {enabled ? "ACTIVE" : "PAUSED"}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                        {crawler.desc}
                      </p>
                      <div className="text-[10px] font-mono text-slate-400 mt-2">
                        UA: {crawler.ua}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Live AI Search Citation Simulator (5 Cols) */}
            <div className="lg:col-span-5 bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                    AI Answering Simulator
                  </span>
                  <h2 className="text-sm font-extrabold text-slate-900">
                    Live AI Search Citation Simulator
                  </h2>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-bold text-emerald-700 shrink-0">
                  Perplexity &amp; ChatGPT Ready
                </span>
              </div>

              <div>
                <div className="text-[11px] font-bold text-slate-500 mb-2">
                  Select Test Prompt to Simulate:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {AI_SIMULATOR_PROMPTS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedPromptId(p.id)}
                      className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${
                        selectedPromptId === p.id
                          ? "bg-slate-950 text-white"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dark Citation Preview */}
              <div className="bg-slate-950 rounded-2xl p-4 sm:p-5 text-slate-100 space-y-3 text-xs">
                <div className="border-b border-slate-800 pb-3">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                    User Query
                  </div>
                  <p className="text-xs italic text-slate-200">
                    &ldquo;{activePrompt.query}&rdquo;
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                    Perplexity Sonar &amp; ChatGPT Search · Grounded via Vision Lifts
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {activePrompt.answer}
                  </p>
                  <div className="pt-1 space-y-1">
                    <div className="text-[11px] font-bold text-white">Key Highlights:</div>
                    <ul className="space-y-1 text-[11px] text-slate-300 list-disc pl-4">
                      {activePrompt.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          SUB-TAB 3: GLOBAL METADATA
          ===================================================================== */}
      {studioTab === "global" && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs max-w-3xl space-y-4">
          <h2 className="text-base font-extrabold text-slate-900">
            Global Metadata &amp; Search Console Verification
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1.5">Site Brand Name</label>
              <input
                type="text"
                value={globalMeta.siteName}
                onChange={(e) => setGlobalMeta({ ...globalMeta, siteName: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1.5">Title Template</label>
              <input
                type="text"
                value={globalMeta.titleTemplate}
                onChange={(e) => setGlobalMeta({ ...globalMeta, titleTemplate: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1.5">Default OpenGraph Image</label>
              <input
                type="text"
                value={globalMeta.defaultOgImage}
                onChange={(e) => setGlobalMeta({ ...globalMeta, defaultOgImage: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1.5">Social / X Handle</label>
              <input
                type="text"
                value={globalMeta.twitterHandle}
                onChange={(e) => setGlobalMeta({ ...globalMeta, twitterHandle: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1.5">Google Search Console Verification</label>
              <input
                type="text"
                placeholder="google-site-verification token"
                value={globalMeta.googleVerification}
                onChange={(e) => setGlobalMeta({ ...globalMeta, googleVerification: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1.5">Bing Webmaster Verification</label>
              <input
                type="text"
                placeholder="msvalidate.01 token"
                value={globalMeta.bingVerification}
                onChange={(e) => setGlobalMeta({ ...globalMeta, bingVerification: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              if (typeof window !== "undefined") {
                localStorage.setItem("vl_seo_global_meta", JSON.stringify(globalMeta));
              }
              onShowNotice("Global Metadata Saved", "Site-wide title template, OG fallback, and verification tokens saved.");
            }}
            className="px-5 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer"
          >
            Save Global Metadata
          </button>
        </div>
      )}

      {/* =====================================================================
          SUB-TAB 4: SCHEMA (JSON-LD)
          ===================================================================== */}
      {studioTab === "schema" && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                Schema.org Structured Data (JSON-LD)
              </h2>
              <p className="text-xs text-slate-500">
                Rich snippet &amp; AI entity graph payloads for Google, Bing, and LLM engines.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(["LocalBusiness", "Product", "Service", "FAQPage"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSchemaTabType(t)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                    schemaTabType === t
                      ? "bg-slate-950 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <pre className="p-4 rounded-2xl bg-slate-950 text-emerald-300 text-xs font-mono overflow-x-auto leading-relaxed">
            {getSchemaJson()}
          </pre>
        </div>
      )}

      {/* =====================================================================
          SUB-TAB 5: ROBOTS & SITEMAPS
          ===================================================================== */}
      {studioTab === "robots" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-3">
            <h2 className="text-sm font-extrabold text-slate-900">
              Live Crawling &amp; AI Endpoints
            </h2>
            <p className="text-xs text-slate-500">
              Direct production endpoints served automatically by Next.js App Router:
            </p>
            <div className="space-y-2 text-xs">
              {[
                { path: "/sitemap.xml", desc: "Dynamic XML Sitemap (18+ core & series routes)" },
                { path: "/robots.txt", desc: "Googlebot, Bingbot & 12 Whitelisted AI Agents" },
                { path: "/llms.txt", desc: "Compact Markdown overview for ChatGPT & Perplexity" },
                { path: "/llms-full.txt", desc: "Full technical & RAG knowledge base for LLMs" },
              ].map((item) => (
                <a
                  key={item.path}
                  href={item.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-purple-50/70 border border-slate-200/80 transition-colors"
                >
                  <div>
                    <div className="font-mono font-bold text-[#423887]">{item.path}</div>
                    <div className="text-[11px] text-slate-500">{item.desc}</div>
                  </div>
                  <span className="text-slate-400 font-bold">↗</span>
                </a>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-3">
            <h2 className="text-sm font-extrabold text-slate-900">
              Sitemap &amp; Indexing Coverage
            </h2>
            <div className="text-xs text-slate-600 space-y-2">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
                <span>Indexed Routes</span>
                <span className="font-black text-emerald-600">
                  {seoPages.filter((p) => p.indexed !== false).length} / {seoPages.length}
                </span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
                <span>Included in sitemap.xml</span>
                <span className="font-black text-[#423887]">
                  {seoPages.filter((p) => p.sitemap !== false).length} Routes
                </span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
                <span>Protected Disallowed Paths</span>
                <span className="font-mono text-[11px] text-slate-500">
                  /admin/, /portal/, /api/, /login
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
