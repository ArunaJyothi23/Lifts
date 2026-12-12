"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  PageContentConfig,
  getPageContentsFromFirestore,
  savePageContentToFirestore,
} from "@/lib/firestoreService";

interface WebsitePagesCmsProps {
  onShowNotice: (title: string, message: string) => void;
}

export const DEFAULT_WEBSITE_PAGES: PageContentConfig[] = [
  {
    slug: "/",
    pageName: "Homepage",
    category: "Core",
    badgeText: "Operating Since 2012 · Telangana, India",
    heroTitle: "Elevating Spaces. Moving People. Building Trust.",
    heroSubtitle:
      "Reliable elevator solutions engineered for homes, commercial buildings, hospitals and industrial applications. Designed for safety, built for performance, and supported for the long run.",
    primaryCtaLabel: "Book a Free Site Survey",
    primaryCtaHref: "/book-survey",
    heroImage: "/images/hero-lobby.png",
    secondaryImage: "/images/residential.png",
    bodyHighlight: "Runs on single-phase power · 40% lower energy use · Quiet <48 dB · ARD included",
    sections: [
      {
        heading: "1. Residential & Luxury Villa Elevators",
        body: "Whisper-quiet 150mm near-pitless home lifts operating on single-phase 220V power with zero deep excavation.",
      },
      {
        heading: "2. Commercial Gearless MRL Systems",
        body: "High-speed PMSM traction elevators up to 2.5 m/s with intelligent group dispatch for corporate towers and malls.",
      },
      {
        heading: "3. Hospital Bed & Industrial Freight Lifts",
        body: "NBC 2016 compliant stretcher elevators with +/-2mm S-curve leveling and heavy-duty cargo hoists up to 5,000 kg.",
      },
      {
        heading: "4. 24/7 Telangana-Wide AMC & Rescue",
        body: "Direct engineer dispatch across Karimnagar, Hyderabad, Warangal, and all 33 districts via +91 9700 123 878.",
      },
    ],
    lastUpdated: "",
  },
  {
    slug: "/about",
    pageName: "About Us",
    category: "Core",
    badgeText: "Operating Since 2012 · Telangana, India",
    heroTitle: "Operating Since 2012 with Uncompromising Engineering Integrity",
    heroSubtitle:
      "Founded by Ramesh Vilasagar, Vision Lifts & Solutions designs, manufactures, and installs precision elevators across all 33 districts of Telangana.",
    primaryCtaLabel: "Explore Our Projects",
    primaryCtaHref: "/projects",
    heroImage: "/images/hero-lobby.png",
    secondaryImage: "/images/cabin-study.png",
    bodyHighlight: "100% Direct Founder Engineering Accountability · Karimnagar HQ & Hyderabad Hub",
    sections: [
      {
        heading: "1. Our Founding Story (Since 2012)",
        body: "When founding the company in 2012, the driving philosophy was straightforward: treat every elevator hoistway as if our own families would step into that cabin daily. We take full ownership of the lifecycle—from blueprint planning to round-the-clock maintenance.",
      },
      {
        heading: "2. Principal Founder Engineering — Ramesh Vilasagar",
        body: "Operating since 2012 with extensive hands-on expertise in traction mechanics, VVVF microprocessor controls, hydraulic systems, and certified hoistway structural erection across Telangana.",
      },
      {
        heading: "3. Direct Field Accountability (Zero Subcontracting)",
        body: "Every installation, laser rail alignment, 125% load test, and AMC inspection is executed by our in-house engineers stationed at Karimnagar Central HQ and Hyderabad Regional Hub.",
      },
      {
        heading: "4. 8-Step Customer Guidance Journey",
        body: "From first enquiry and free hoistway laser survey to CAD blueprinting, fabrication, erection, statutory inspection, and 24/7 lifecycle AMC care.",
      },
    ],
    lastUpdated: "",
  },
  {
    slug: "/solutions",
    pageName: "Solutions",
    category: "Core",
    badgeText: "Vertical Mobility by Building Type",
    heroTitle: "Tailored Elevator Solutions for Every Architecture",
    heroSubtitle:
      "From compact 150mm pitless duplex villa lifts to heavy-duty industrial freight elevators and NBC-compliant hospital bed lifts.",
    primaryCtaLabel: "Book Free Hoistway Survey",
    primaryCtaHref: "/book-survey",
    heroImage: "/images/residential.png",
    secondaryImage: "/images/commercial.png",
    bodyHighlight: "Villas · Apartments · Commercial Towers · Hospitals · Hotels · Factories",
    sections: [
      {
        heading: "1. Villas & Independent Homes (VL-Home Luxe)",
        body: "150mm pitless / shallow-pit residential lifts running on 220V single-phase domestic power, 250–450 kg capacity (3–6 pax), speed 0.5–0.7 m/s.",
      },
      {
        heading: "2. Commercial Offices & Malls (VL-Commercial MRL)",
        body: "Machine-room-less PMSM gearless systems from 544–1360 kg (8–20 pax), speeds 1.0–1.75 m/s on 3-phase 415V power.",
      },
      {
        heading: "3. Hospitals & Nursing Homes (VL-Medicare Stretcher)",
        body: "1020–1768 kg bed + attendant capacity, +/-2mm S-curve leveling, and NBC 2016 fire evacuation compliance.",
      },
      {
        heading: "4. Industrial & Warehouse Freight (VL-Heavy Cargo)",
        body: "1000–5000 kg heavy-load freight elevators with reinforced chequered steel flooring and bi-parting doors.",
      },
    ],
    lastUpdated: "",
  },
  {
    slug: "/products",
    pageName: "Products & Series",
    category: "Product Series",
    badgeText: "Complete Elevator Portfolio",
    heroTitle: "Precision Elevator Models & Engineering Series",
    heroSubtitle:
      "Compare our SL Series villa lifts, VL Series commercial gearless MRL elevators, and RMG Series hospital & freight systems.",
    primaryCtaLabel: "Request Itemized Quote",
    primaryCtaHref: "/quote-request",
    heroImage: "/images/commercial.png",
    secondaryImage: "/images/residential.png",
    bodyHighlight: "IS 14665 & NBC 2016 Certified · Custom Cabin Dimensions",
    sections: [
      {
        heading: "1. SL Series (Villa & Home Lifts)",
        body: "150mm pitless ramp option, 2750mm overhead, 0.30–0.65 m/s, 300–630 kg (3–8 pax), Single Phase 220V / 3-Phase.",
      },
      {
        heading: "2. VL Series (Commercial Gearless MRL)",
        body: "Up to 2.5 m/s, 544–1600 kg (8–24 pax), up to 30 floors, regenerative VVVF drive with smart group dispatch.",
      },
      {
        heading: "3. RMG Series (Hospital & Stretcher)",
        body: "1020–2040 kg bed lift, +/-2mm VVVF S-curve leveling, Code-Blue override, and 2-hour fire-rated doors.",
      },
      {
        heading: "4. Panoramic Glass Capsule & Heavy Freight",
        body: "360-degree curved laminated safety glass capsules for atriums and 1,000–5,000 kg industrial cargo lifts.",
      },
    ],
    lastUpdated: "",
  },
  {
    slug: "/sl-series",
    pageName: "SL Series (Villa & Home)",
    category: "Product Series",
    badgeText: "Pitless 150mm · Single Phase 220V",
    heroTitle: "SL Series Luxury Home & Villa Lifts",
    heroSubtitle:
      "Whisper-quiet residential elevators engineered for Indian duplexes and bungalows with zero deep excavation and built-in ARD.",
    primaryCtaLabel: "Book Villa Site Survey",
    primaryCtaHref: "/book-survey",
    heroImage: "/images/residential.png",
    secondaryImage: "/images/cabin-study.png",
    bodyHighlight: "220V Domestic Power · <48 dB Acoustic Rating · 40% Energy Savings",
    sections: [
      {
        heading: "1. Near-Pitless 150mm Engineering",
        body: "Operates with as little as 150mm below floor level—ideal for finished duplex villas without deep concrete pit digging.",
      },
      {
        heading: "2. No Rooftop Machine Room Needed",
        body: "Compact gearless motor sits inside the shaft with 2750mm minimum overhead clearance.",
      },
      {
        heading: "3. Domestic Single-Phase 230V Power",
        body: "Plugs into home power and uses ~30% less energy than conventional hydraulic lifts, with ARD battery rescue included.",
      },
    ],
    lastUpdated: "",
  },
  {
    slug: "/vl-series",
    pageName: "VL Series (Commercial MRL)",
    category: "Product Series",
    badgeText: "Gearless PMSM · Up to 2.5 m/s",
    heroTitle: "VL Series High-Speed Commercial MRL",
    heroSubtitle:
      "Machine-room-less traction elevators designed for IT parks, corporate towers, malls, and high-rise apartments.",
    primaryCtaLabel: "Get Commercial Proposal",
    primaryCtaHref: "/quote-request",
    heroImage: "/images/commercial.png",
    secondaryImage: "/images/project-commercial.png",
    bodyHighlight: "6 to 24 Passengers · Regenerative VVVF Drive · Smart Group Control",
    sections: [
      {
        heading: "1. PMSM Gearless Monadrive",
        body: "Permanent magnet synchronous motors deliver speeds up to 2.5 m/s with 40% regenerative energy savings.",
      },
      {
        heading: "2. Group Supervisory Dispatch",
        body: "Simplex, Duplex, Triplex & Quadplex traffic algorithms cut waiting times by up to 35% during peak office hours.",
      },
      {
        heading: "3. 128-Beam 3D Light Curtain & Fire Rating",
        body: "Equipped with 2-hour NBC 2016 fire-rated landing doors, RFID access control, and dual mechanical brakes.",
      },
    ],
    lastUpdated: "",
  },
  {
    slug: "/rmg-series",
    pageName: "RMG Series (Hospital & Freight)",
    category: "Product Series",
    badgeText: "NBC 2016 Compliant · +/-2mm Leveling",
    heroTitle: "RMG Series Hospital Bed & Stretcher Lifts",
    heroSubtitle:
      "Jerk-free S-curve microprocessor leveling for ICU stretchers, medical clinics, and heavy-duty industrial cargo movement.",
    primaryCtaLabel: "Consult Healthcare Engineer",
    primaryCtaHref: "/book-survey",
    heroImage: "/images/hospital.png",
    secondaryImage: "/images/safety-panel.png",
    bodyHighlight: "36-Beam Infrared Curtain · Fireman Recall · Antibacterial SS304 Cabin",
    sections: [
      {
        heading: "1. Precision +/-2mm S-Curve Leveling",
        body: "Eliminates wheel bump and gurney jarring when transferring critical ICU patients across hospital floors.",
      },
      {
        heading: "2. Code-Blue Priority & Stretcher Depth",
        body: "Key-operated emergency recall bypasses landing calls for immediate surgical and trauma transit.",
      },
      {
        heading: "3. Hygienic SS 304 & Anti-Static Flooring",
        body: "Antibacterial stainless steel interiors with bumper guardrails and disinfectant-resistant medical vinyl.",
      },
    ],
    lastUpdated: "",
  },
  {
    slug: "/cabins-finishes",
    pageName: "Cabins & Finishes",
    category: "Product Series",
    badgeText: "Architectural Interior Studio",
    heroTitle: "Luxury Cabins, Titanium & Panoramic Glass",
    heroSubtitle:
      "Customize your elevator cabin with Rose Gold PVD Titanium, Mirror Etched SS, Italian LED ceilings, and touch COP panels.",
    primaryCtaLabel: "Request Finish Samples",
    primaryCtaHref: "/quote-request",
    heroImage: "/images/cabin-study.png",
    secondaryImage: "/images/hero-lobby.png",
    bodyHighlight: "Rose Gold Titanium · Hairline SS · Glass Capsule · Digital TFT Displays",
    sections: [
      {
        heading: "1. PVD Titanium & Etched Stainless Steel",
        body: "Rose Gold Mirror Titanium, Hairline SS 304, Smoked Bronze, and custom laser-etched geometric wall panels.",
      },
      {
        heading: "2. Panoramic Laminated Safety Glass",
        body: "10mm + 10mm EN 12600 toughened laminated glass cabins for luxury villas, hotels, and corporate atriums.",
      },
      {
        heading: "3. Lighting, COP & Flooring Customization",
        body: "High-CRI diffused LED ceilings, 7-inch TFT multimedia COP screens, and Italian marble or granite inlays.",
      },
    ],
    lastUpdated: "",
  },
  {
    slug: "/production-hub",
    pageName: "Production Hub",
    category: "Operations",
    badgeText: "In-House Manufacturing & B2B Supply",
    heroTitle: "Vision Lifts Production Hub & Component Facility",
    heroSubtitle:
      "Direct CNC sheet fabrication, VVVF control panel assembly, traction machine testing, and B2B component supply across Telangana.",
    primaryCtaLabel: "Submit B2B Enquiry",
    primaryCtaHref: "/b2b-enquiry",
    heroImage: "/images/production-hub.png",
    secondaryImage: "/images/safety-panel.png",
    bodyHighlight: "Karimnagar Central Manufacturing · Pre-Dispatch Load Calibration · OEM Spares",
    sections: [
      {
        heading: "1. PMSM Traction Machines & Controllers",
        body: "Pre-tested gearless motors and 32-bit microprocessor VVVF control panels stocked for contractors and OEM partners.",
      },
      {
        heading: "2. Door Systems & Cabin Fabrication",
        body: "Telescopic, center-opening, and big-vision glass door operators fabricated in-house at our Karimnagar facility.",
      },
      {
        heading: "3. Mechanical Hardware & Fixtures",
        body: "Guide rails, overspeed governors, buffers, wire ropes, and touchless LOP/COP fixtures ready for rapid dispatch.",
      },
    ],
    lastUpdated: "",
  },
  {
    slug: "/services",
    pageName: "Services & AMC",
    category: "Operations",
    badgeText: "24/7 Lifecycle Care & Maintenance",
    heroTitle: "Comprehensive AMC, Modernization & Rescue",
    heroSubtitle:
      "Gold and Silver Annual Maintenance Contracts, legacy lift modernization, and 24/7 emergency breakdown support across 33 districts.",
    primaryCtaLabel: "Book Free Safety Audit",
    primaryCtaHref: "/book-survey",
    heroImage: "/images/safety-panel.png",
    secondaryImage: "/images/commercial.png",
    bodyHighlight: "24/7 Helpline: 9700 123 878 · Genuine OEM Spares · Monthly Preventive Audits",
    sections: [
      {
        heading: "1. Design & Civil Engineering Consultation",
        body: "Free on-site shaft measurement, CAD drawings, beam load calculations, and electrical load specs.",
      },
      {
        heading: "2. Turnkey Installation & Commissioning",
        body: "Laser-guided rail plumb alignment, 125% overload testing, and full statutory lift inspector certification.",
      },
      {
        heading: "3. Modernization & 24/7 Breakdown Rescue",
        body: "Upgrade ageing geared lifts to PMSM gearless efficiency with <30-minute Karimnagar breakdown response.",
      },
    ],
    lastUpdated: "",
  },
  {
    slug: "/projects",
    pageName: "Projects Portfolio",
    category: "Core",
    badgeText: "Verified Telangana Installations",
    heroTitle: "Delivered Elevator Case Studies & Portfolio",
    heroSubtitle:
      "Explore completed residential, commercial, hospital, and industrial elevator installations across Karimnagar, Hyderabad, and Warangal.",
    primaryCtaLabel: "Schedule Site Inspection",
    primaryCtaHref: "/book-survey",
    heroImage: "/images/project-commercial.png",
    secondaryImage: "/images/hero-lobby.png",
    bodyHighlight: "500+ Active Installations · 100% Statutory Inspection Pass Rate",
    sections: [
      {
        heading: "1. Residential & Luxury Villa Landmarks",
        body: "Custom pitless glass and rose-gold titanium home elevators across Jubilee Hills, Banjara Hills, and Karimnagar.",
      },
      {
        heading: "2. Commercial, Retail & Healthcare Projects",
        body: "High-speed MRL towers and stretcher bed lifts delivered for Vasavi Group, Trends, Croma, and Prathima Healthcare.",
      },
    ],
    lastUpdated: "",
  },
  {
    slug: "/safety-technology",
    pageName: "Safety & Technology",
    category: "Core",
    badgeText: "IS 14665 & NBC 2016 Compliant",
    heroTitle: "8-Tier Redundant Safety & ARD Engineering",
    heroSubtitle:
      "Every Vision Lifts installation integrates Automatic Rescue Device (ARD), overspeed governors, and 36-beam door curtains.",
    primaryCtaLabel: "Book Safety Inspection",
    primaryCtaHref: "/book-survey",
    heroImage: "/images/safety-panel.png",
    secondaryImage: "/images/production-hub.png",
    bodyHighlight: "ARD Anti-Trap Standard · Phase Failure Shield · Bidirectional Governor",
    sections: [
      {
        heading: "1. Automatic Rescue Device (ARD) 4-Step Evacuation",
        body: "Detects grid loss in <50ms, activates 48V/96V backup inverter, calculates lowest-torque direction, and docks flush at nearest floor.",
      },
      {
        heading: "2. 8-Tier Redundant Fail-Safe Shield",
        body: "Overspeed governors, 36-beam infrared curtains, overload sensors, fireman drive, 2-way intercom, phase protection, and shaft buffers.",
      },
      {
        heading: "3. Statutory BIS & ISO Compliance",
        body: "Engineered to IS 14665 (Parts 1–5), IS 15259:2002, NBC 2016, and ISO 9001:2015 traceability standards.",
      },
    ],
    lastUpdated: "",
  },
  {
    slug: "/telangana-network",
    pageName: "Telangana Network",
    category: "Operations",
    badgeText: "All 33 Districts Covered",
    heroTitle: "Statewide Engineer Dispatch Across Telangana",
    heroSubtitle:
      "Rapid installation and breakdown support from Karimnagar Central HQ and Hyderabad Regional Hub to all 33 districts.",
    primaryCtaLabel: "Call 9700 123 878",
    primaryCtaHref: "/contact",
    heroImage: "/images/telangana-enquiry-map.jpg",
    secondaryImage: "/images/hero-lobby.png",
    bodyHighlight: "Karimnagar · Hyderabad · Warangal · Nizamabad · Khammam · Adilabad",
    sections: [
      {
        heading: "1. Karimnagar Central HQ & North Telangana",
        body: "<1 hour dispatch across Karimnagar, Jagtial, Peddapalli, Sircilla, Mancherial, Nizamabad, and Adilabad.",
      },
      {
        heading: "2. Greater Hyderabad & East/South Hubs",
        body: "Dedicated mobile engineering crews covering Hyderabad, Rangareddy, Warangal, Khammam, Nalgonda, and Suryapet.",
      },
    ],
    lastUpdated: "",
  },
  {
    slug: "/contact",
    pageName: "Contact & Branches",
    category: "Core",
    badgeText: "Karimnagar HQ & Hyderabad Hub",
    heroTitle: "Connect With Our Elevator Engineering Desk",
    heroSubtitle:
      "Visit our Kisan Nagar, Karimnagar headquarters or reach our 24/7 Telangana helpline for site surveys, quotes, and AMC support.",
    primaryCtaLabel: "Book Free Site Survey",
    primaryCtaHref: "/book-survey",
    heroImage: "/images/hero-lobby.png",
    secondaryImage: "/images/telangana-enquiry-map.jpg",
    bodyHighlight: "0-5-240, Kisan Nagar, Karimnagar – 505001 · +91 9700 123 878",
    sections: [
      {
        heading: "1. Karimnagar Central HQ & Workshop",
        body: "0-5-240, Kisan Nagar, Near Surya Paper, Karimnagar, Telangana – 505001. Direct Helpline: +91 9700 123 878.",
      },
      {
        heading: "2. Engineering Consultation & Hyderabad Hub",
        body: "Principal Engineering Desk: +91 98484 80868 | Email: visionliftsandsolutions@gmail.com.",
      },
    ],
    lastUpdated: "",
  },
  {
    slug: "/book-survey",
    pageName: "Book Site Survey",
    category: "Operations",
    badgeText: "Zero-Cost Engineering Visit",
    heroTitle: "Book a Free Hoistway Laser Site Survey",
    heroSubtitle:
      "Our principal engineers measure your shaft, pit depth, and power supply to provide free CAD layouts and an itemized quote.",
    primaryCtaLabel: "Submit Survey Request",
    primaryCtaHref: "/book-survey",
    heroImage: "/images/cabin-study.png",
    secondaryImage: "/images/residential.png",
    bodyHighlight: "Free CAD Blueprint · Pit & Overhead Clearance Check · Same-Week Visit",
    sections: [
      {
        heading: "1. Laser Shaft Measurement (+/-2mm)",
        body: "On-site physical audit of shaft width, depth, pit clearance, and rooftop headroom across all 33 Telangana districts.",
      },
      {
        heading: "2. Free Civil CAD Layout & Quotation",
        body: "Receive custom civil drawings and transparent itemized pricing within 48 hours of inspection.",
      },
    ],
    lastUpdated: "",
  },
  {
    slug: "/quote-request",
    pageName: "Quote Request",
    category: "Operations",
    badgeText: "Transparent Itemized Pricing",
    heroTitle: "Instant Elevator Quotation & Spec Estimate",
    heroSubtitle:
      "Get accurate pricing for passenger, villa, hospital, or freight elevators tailored to your building floors and cabin finish.",
    primaryCtaLabel: "Request Quotation",
    primaryCtaHref: "/quote-request",
    heroImage: "/images/commercial.png",
    secondaryImage: "/images/cabin-study.png",
    bodyHighlight: "Zero Hidden Charges · Complete Shaft & Civil Guidance Included",
    sections: [
      {
        heading: "1. What Informs Your Proposal",
        body: "Building type, number of stops, passenger/load capacity, door configuration, and cabin interior finish.",
      },
    ],
    lastUpdated: "",
  },
  {
    slug: "/b2b-enquiry",
    pageName: "B2B Enquiry",
    category: "Operations",
    badgeText: "Builders & OEM Partners",
    heroTitle: "B2B Component Supply & Bulk Contracting",
    heroSubtitle:
      "Partner with Vision Lifts Production Hub for bulk lift packages, traction machines, doors, and control panels.",
    primaryCtaLabel: "Submit B2B Request",
    primaryCtaHref: "/b2b-enquiry",
    heroImage: "/images/production-hub.png",
    secondaryImage: "/images/commercial.png",
    bodyHighlight: "Direct Factory Pricing · Builder Volume Contracts · Priority Dispatch",
    sections: [
      {
        heading: "1. Direct Factory OEM Supply",
        body: "Bulk pricing and priority dispatch for PMSM traction machines, VVVF panels, doors, and fabricated cabins.",
      },
    ],
    lastUpdated: "",
  },
  {
    slug: "/service-request",
    pageName: "Service Request",
    category: "Operations",
    badgeText: "24/7 Rapid Breakdown Desk",
    heroTitle: "Log an Elevator Service or AMC Request",
    heroSubtitle:
      "Report a breakdown, request an AMC renewal, or schedule a preventive safety inspection anywhere in Telangana.",
    primaryCtaLabel: "Dispatch Engineer",
    primaryCtaHref: "/service-request",
    heroImage: "/images/safety-panel.png",
    secondaryImage: "/images/hero-lobby.png",
    bodyHighlight: "Emergency Helpline: 9700 123 878 · Fast Technician Turnaround",
    sections: [
      {
        heading: "1. Emergency & Preventive Dispatch",
        body: "Log door operation, leveling, noise, or AMC inspection requests for rapid technician assignment.",
      },
    ],
    lastUpdated: "",
  },
  {
    slug: "/privacy-policy",
    pageName: "Privacy Policy",
    category: "Legal",
    badgeText: "VISION LIFTS & SOLUTIONS / LEGAL",
    heroTitle: "Privacy Policy",
    heroSubtitle:
      "Last Updated: October 2026 · Demonstrating commitment to client data integrity.",
    primaryCtaLabel: "Contact Support",
    primaryCtaHref: "/contact",
    heroImage: "/images/vision-lifts-logo.png",
    secondaryImage: "",
    bodyHighlight: "Strict Confidentiality of Architectural Drawings & Client Contact Records",
    sections: [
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
    ],
    lastUpdated: "",
  },
  {
    slug: "/terms",
    pageName: "Terms & Conditions",
    category: "Legal",
    badgeText: "VISION LIFTS & SOLUTIONS / LEGAL",
    heroTitle: "Terms & Conditions",
    heroSubtitle:
      "Engineering standards, site survey conditions, and service agreements.",
    primaryCtaLabel: "Contact Legal Desk",
    primaryCtaHref: "/contact",
    heroImage: "/images/vision-lifts-logo.png",
    secondaryImage: "",
    bodyHighlight: "IS 14665 Warranty Standards · Transparent AMC Terms",
    sections: [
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
    ],
    lastUpdated: "",
  },
];

const WEBSITE_IMAGE_ASSETS = [
  "/images/hero-lobby.png",
  "/images/hero-luxury-villa-gold.jpg",
  "/images/hero-modern-residential.jpg",
  "/images/hero-panoramic-glass.jpg",
  "/images/residential.png",
  "/images/commercial.png",
  "/images/hospital.png",
  "/images/industrial.png",
  "/images/cabin-study.png",
  "/images/safety-panel.png",
  "/images/project-commercial.png",
  "/images/project-hospital.png",
  "/images/project-industrial.png",
  "/images/project-residence.png",
  "/images/telangana-enquiry-map.jpg",
  "/images/vision-lifts-logo.png",
];

const CMS_ICON_OPTIONS = [
  { id: "sparkles", label: "Sparkles", path: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" },
  { id: "shield", label: "Shield", path: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
  { id: "building", label: "Building", path: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" },
  { id: "zap", label: "Power", path: "M13 10V3L4 14h7v7l9-11h-7z" },
  { id: "wrench", label: "Service", path: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" },
  { id: "award", label: "Quality", path: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" },
  { id: "mappin", label: "Location", path: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" },
  { id: "check", label: "Verified", path: "M5 13l4 4L19 7" },
];

function CmsSvgIcon({ iconId, className = "w-4 h-4" }: { iconId?: string; className?: string }) {
  const found = CMS_ICON_OPTIONS.find((i) => i.id === iconId) || CMS_ICON_OPTIONS[0];
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={found.path} />
    </svg>
  );
}

export default function WebsitePagesCms({ onShowNotice }: WebsitePagesCmsProps) {
  const [pages, setPages] = useState<PageContentConfig[]>(DEFAULT_WEBSITE_PAGES);
  const [selectedSlug, setSelectedSlug] = useState<string>("/");
  const [form, setForm] = useState<PageContentConfig>(DEFAULT_WEBSITE_PAGES[0]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [mobileView, setMobileView] = useState<"list" | "editor">("list");
  const [imagePickerTarget, setImagePickerTarget] = useState<"heroImage" | "secondaryImage" | null>(null);
  const [saving, setSaving] = useState(false);

  const mergePage = (def: PageContentConfig, saved?: PageContentConfig): PageContentConfig => {
    if (!saved) return def;
    return {
      ...def,
      ...saved,
      sections: saved.sections && saved.sections.length > 0 ? saved.sections : def.sections,
    };
  };

  useEffect(() => {
    const loadPages = async () => {
      let merged = [...DEFAULT_WEBSITE_PAGES];
      if (typeof window !== "undefined") {
        try {
          const cached = localStorage.getItem("vl_cms_pages");
          if (cached) {
            const parsed = JSON.parse(cached) as PageContentConfig[];
            merged = merged.map((def) => mergePage(def, parsed.find((p) => p.slug === def.slug)));
          }
        } catch {
          // ignore
        }
      }
      const dbPages = await getPageContentsFromFirestore();
      if (dbPages && dbPages.length > 0) {
        merged = merged.map((def) => mergePage(def, dbPages.find((p) => p.slug === def.slug)));
      }
      setPages(merged);
      setForm(merged[0]);
    };
    loadPages();
  }, []);

  const handleSelectPage = (page: PageContentConfig) => {
    setSelectedSlug(page.slug);
    setForm({ ...page });
    setMobileView("editor");
  };

  const handleResetDefault = () => {
    const def = DEFAULT_WEBSITE_PAGES.find((p) => p.slug === form.slug);
    if (def) {
      setForm({ ...def });
      onShowNotice("Default Content Restored", `Restored recommended defaults for "${def.pageName}". Click Save to publish.`);
    }
  };

  const handleMoveSection = (index: number, dir: -1 | 1) => {
    const list = [...(form.sections || [])];
    const target = index + dir;
    if (target < 0 || target >= list.length) return;
    [list[index], list[target]] = [list[target], list[index]];
    setForm({ ...form, sections: list });
  };

  const handleSavePage = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const updatedPage: PageContentConfig = {
      ...form,
      lastUpdated: new Date().toISOString(),
    };
    const nextPages = pages.map((p) => (p.slug === updatedPage.slug ? updatedPage : p));
    setPages(nextPages);
    if (typeof window !== "undefined") {
      localStorage.setItem("vl_cms_pages", JSON.stringify(nextPages));
    }
    await savePageContentToFirestore(updatedPage);
    setSaving(false);
    onShowNotice(
      "Page Content Published",
      `All text, icons, sections, and images for "${updatedPage.pageName}" (${updatedPage.slug}) are now live.`
    );
  };

  const filteredPages = pages.filter((p) => {
    const matchesSearch =
      p.pageName.toLowerCase().includes(search.toLowerCase()) ||
      p.slug.toLowerCase().includes(search.toLowerCase());
    const matchesCat = categoryFilter === "All" || p.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Executive Header */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-purple-50 border border-purple-200/80 text-[10px] font-extrabold uppercase tracking-wider text-[#423887] mb-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Complete Live Website CMS · {pages.length} Pages</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Website Content, Icons &amp; Media Studio
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Edit headlines, body copy, section blocks, vector icons, CTA buttons, and images across every live page.
          </p>
        </div>

        <a
          href={form.slug}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold transition-all inline-flex items-center justify-center gap-2 shrink-0 shadow-xs w-full sm:w-auto"
          style={{ color: "#ffffff" }}
        >
          <span style={{ color: "#ffffff" }}>Preview {form.slug === "/" ? "Homepage" : form.slug}</span>
          <span style={{ color: "#ffffff" }}>↗</span>
        </a>
      </div>

      {/* 2-Column Studio Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Sidebar: All 20 Live Website Pages */}
        <div
          className={`lg:col-span-4 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 space-y-3 lg:sticky lg:top-20 ${
            mobileView === "editor" ? "hidden lg:block" : "block"
          }`}
        >
          <input
            type="text"
            placeholder="Search website pages..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#423887]/15"
          />

          <div className="flex flex-wrap gap-1">
            {["All", "Core", "Product Series", "Operations", "Legal"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer transition-all ${
                  categoryFilter === cat
                    ? "bg-[#423887] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-1.5 lg:max-h-[600px] lg:overflow-y-auto lg:pr-1">
            {filteredPages.map((page) => {
              const active = selectedSlug === page.slug;
              return (
                <button
                  key={page.slug}
                  type="button"
                  onClick={() => handleSelectPage(page)}
                  className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                    active
                      ? "bg-slate-950 text-white border-slate-950 shadow-sm"
                      : "bg-white hover:bg-slate-50 text-slate-800 border-slate-200/70"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold truncate">{page.pageName}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                        active ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {page.sections?.length || 0} sec
                    </span>
                  </div>
                  <div
                    className={`text-[11px] font-mono mt-1 truncate ${
                      active ? "text-slate-300" : "text-slate-400"
                    }`}
                  >
                    {page.slug}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Panel: Full-Detail Executive Editor (Zero Hidden Tabs) */}
        <form
          onSubmit={handleSavePage}
          className={`lg:col-span-8 space-y-5 text-xs ${
            mobileView === "list" ? "hidden lg:block" : "block"
          }`}
        >
          {/* Mobile Back to Pages List Button */}
          <div className="lg:hidden flex items-center justify-between bg-white rounded-2xl p-3 border border-slate-200/80 shadow-xs">
            <button
              type="button"
              onClick={() => setMobileView("list")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer"
            >
              <span>←</span>
              <span>All Pages ({pages.length})</span>
            </button>
            <span className="text-[11px] font-mono font-bold text-[#863078] truncate max-w-[160px]">
              {form.slug}
            </span>
          </div>

          {/* Card 1: Hero, Badge Icon & Copy */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  1. Hero, Badge &amp; Copy — {form.pageName}
                </h2>
                <span className="text-[11px] font-mono text-[#863078] font-bold">
                  Route: {form.slug}
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
                {form.category}
              </span>
            </div>

            {/* Badge Icon Picker + Badge Text */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-5">
                <label className="block font-bold text-slate-700 mb-1.5">
                  Badge Icon
                </label>
                <div className="flex flex-wrap gap-1.5 p-2 rounded-xl bg-slate-50 border border-slate-200">
                  {CMS_ICON_OPTIONS.map((ico) => {
                    const selected = (form.badgeIcon || "sparkles") === ico.id;
                    return (
                      <button
                        key={ico.id}
                        type="button"
                        onClick={() => setForm({ ...form, badgeIcon: ico.id })}
                        title={ico.label}
                        className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                          selected
                            ? "bg-[#423887] text-white border-[#423887] shadow-2xs"
                            : "bg-white text-slate-600 border-slate-200 hover:border-purple-300"
                        }`}
                      >
                        <CmsSvgIcon iconId={ico.id} className="w-3.5 h-3.5" />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="sm:col-span-7">
                <label className="block font-bold text-slate-700 mb-1.5">
                  Top Eyebrow Badge Text
                </label>
                <input
                  type="text"
                  value={form.badgeText}
                  onChange={(e) => setForm({ ...form, badgeText: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#423887]/15"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1.5">
                Hero Headline (H1)
              </label>
              <input
                type="text"
                required
                value={form.heroTitle}
                onChange={(e) => setForm({ ...form, heroTitle: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#423887]/15"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1.5">
                Hero Description / Body Copy
              </label>
              <textarea
                rows={3}
                required
                value={form.heroSubtitle}
                onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl leading-relaxed focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#423887]/15"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1.5">
                Key Feature / Highlight Strip
              </label>
              <input
                type="text"
                value={form.bodyHighlight}
                onChange={(e) => setForm({ ...form, bodyHighlight: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#423887]/15"
              />
            </div>
          </div>

          {/* Card 2: CTA Buttons & Visual Media */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-6 space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h2 className="text-base font-extrabold text-slate-900">
                2. Action Buttons &amp; Visual Media
              </h2>
              <p className="text-[11px] text-slate-500">
                Configure primary CTA links and select or update page photography.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 mb-1.5">
                  Primary Button Label
                </label>
                <input
                  type="text"
                  value={form.primaryCtaLabel}
                  onChange={(e) => setForm({ ...form, primaryCtaLabel: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1.5">
                  Primary Button Link
                </label>
                <input
                  type="text"
                  value={form.primaryCtaHref}
                  onChange={(e) => setForm({ ...form, primaryCtaHref: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {/* Hero Image */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-slate-700">Hero Image</label>
                  <button
                    type="button"
                    onClick={() => setImagePickerTarget("heroImage")}
                    className="text-[11px] font-bold text-[#423887] hover:text-[#863078] cursor-pointer"
                  >
                    Choose from Library →
                  </button>
                </div>
                <input
                  type="text"
                  value={form.heroImage}
                  onChange={(e) => setForm({ ...form, heroImage: e.target.value })}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-[11px]"
                />
                {form.heroImage && (
                  <div className="relative h-32 w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                    <Image
                      src={form.heroImage}
                      alt={form.pageName}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover"
                    />
                  </div>
                )}
              </div>

              {/* Secondary Image */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-slate-700">Secondary Image</label>
                  <button
                    type="button"
                    onClick={() => setImagePickerTarget("secondaryImage")}
                    className="text-[11px] font-bold text-[#423887] hover:text-[#863078] cursor-pointer"
                  >
                    Choose from Library →
                  </button>
                </div>
                <input
                  type="text"
                  value={form.secondaryImage}
                  onChange={(e) => setForm({ ...form, secondaryImage: e.target.value })}
                  placeholder="/images/..."
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-[11px]"
                />
                {form.secondaryImage ? (
                  <div className="relative h-32 w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                    <Image
                      src={form.secondaryImage}
                      alt={`${form.pageName} secondary`}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="h-32 w-full rounded-xl border border-dashed border-slate-200 bg-slate-50 flex items-center justify-center text-[11px] text-slate-400">
                    No secondary image set
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Card 3: Page Content Sections & Icons */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  3. Page Content Sections &amp; Icons ({form.sections?.length || 0})
                </h2>
                <p className="text-[11px] text-slate-500">
                  Edit every section icon, heading, paragraph, and display order for {form.pageName}.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    sections: [
                      ...(form.sections || []),
                      {
                        heading: `Section ${(form.sections?.length || 0) + 1}`,
                        body: "",
                        icon: "check",
                      },
                    ],
                  })
                }
                className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-[11px] font-bold cursor-pointer shrink-0"
              >
                + Add Section
              </button>
            </div>

            {(form.sections || []).length === 0 ? (
              <div className="p-6 rounded-xl border border-dashed border-slate-200 bg-slate-50 text-center text-xs text-slate-500">
                No sections yet. Click &ldquo;+ Add Section&rdquo; to create editable content blocks.
              </div>
            ) : (
              <div className="space-y-3">
                {(form.sections || []).map((sec, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/90 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      {/* Section Icon Picker */}
                      <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200">
                        {CMS_ICON_OPTIONS.map((ico) => {
                          const activeIco = (sec.icon || "check") === ico.id;
                          return (
                            <button
                              key={ico.id}
                              type="button"
                              title={ico.label}
                              onClick={() => {
                                const next = [...(form.sections || [])];
                                next[idx] = { ...next[idx], icon: ico.id };
                                setForm({ ...form, sections: next });
                              }}
                              className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                                activeIco
                                  ? "bg-[#423887] text-white"
                                  : "text-slate-500 hover:bg-slate-100"
                              }`}
                            >
                              <CmsSvgIcon iconId={ico.id} className="w-3.5 h-3.5" />
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleMoveSection(idx, -1)}
                          disabled={idx === 0}
                          className="px-2 py-1 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                          title="Move up"
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveSection(idx, 1)}
                          disabled={idx === (form.sections?.length || 0) - 1}
                          className="px-2 py-1 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                          title="Move down"
                        >
                          ↓
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const next = (form.sections || []).filter((_, i) => i !== idx);
                            setForm({ ...form, sections: next });
                          }}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-bold text-rose-600 bg-white hover:bg-rose-50 border border-rose-200 cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    <input
                      type="text"
                      value={sec.heading}
                      onChange={(e) => {
                        const next = [...(form.sections || [])];
                        next[idx] = { ...next[idx], heading: e.target.value };
                        setForm({ ...form, sections: next });
                      }}
                      placeholder="Section Heading"
                      className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl font-bold text-slate-900"
                    />
                    <textarea
                      rows={3}
                      value={sec.body}
                      onChange={(e) => {
                        const next = [...(form.sections || [])];
                        next[idx] = { ...next[idx], body: e.target.value };
                        setForm({ ...form, sections: next });
                      }}
                      placeholder="Section content paragraph..."
                      className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl leading-relaxed text-slate-700"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sticky Save & Reset Bar */}
          <div className="sticky bottom-4 z-20 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 border border-slate-200 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleResetDefault}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer transition-all w-full sm:w-auto"
            >
              ↺ Reset Page Defaults
            </button>

            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 bg-gradient-to-r from-[#a22b51] via-[#863078] to-[#423887] hover:opacity-95 text-white font-bold rounded-xl shadow-sm cursor-pointer transition-all disabled:opacity-50 w-full sm:w-auto"
            >
              {saving ? "Saving to Cloud CMS..." : `Save & Publish "${form.pageName}" Changes`}
            </button>
          </div>
        </form>
      </div>

      {/* Visual Image Asset Library Modal */}
      {imagePickerTarget && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-3xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Select Website Image Asset
                </h3>
                <p className="text-xs text-slate-500">
                  Choose any verified image from /public/images
                </p>
              </div>
              <button
                type="button"
                onClick={() => setImagePickerTarget(null)}
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
              >
                Close ✕
              </button>
            </div>

            <div className="p-6 grid grid-cols-2 sm:grid-cols-4 gap-3 max-h-[65vh] overflow-y-auto">
              {WEBSITE_IMAGE_ASSETS.map((imgPath) => (
                <button
                  key={imgPath}
                  type="button"
                  onClick={() => {
                    setForm({ ...form, [imagePickerTarget]: imgPath });
                    setImagePickerTarget(null);
                  }}
                  className={`group text-left rounded-2xl border overflow-hidden transition-all cursor-pointer ${
                    form[imagePickerTarget] === imgPath
                      ? "border-[#423887] ring-2 ring-[#423887]/30"
                      : "border-slate-200 hover:border-purple-300"
                  }`}
                >
                  <div className="relative h-24 w-full bg-slate-100">
                    <Image src={imgPath} alt={imgPath} fill sizes="(max-width: 640px) 50vw, 200px" className="object-cover" />
                  </div>
                  <div className="p-2 text-[10px] font-mono text-slate-600 truncate bg-white">
                    {imgPath.replace("/images/", "")}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
