import { NextResponse } from "next/server";
import {
  getSeoConfigsFromFirestore,
  saveSeoConfigToFirestore,
} from "@/lib/firestoreService";

export interface SeoPageConfig {
  slug: string;
  name: string;
  title: string;
  description: string;
  keywords: string[];
  canonical: string;
  ogImage: string;
  indexed: boolean;
  sitemap: boolean;
  schemaType: "LocalBusiness" | "Product" | "Service" | "Organization";
  lastUpdated: string;
}

// In-memory persistent SEO configuration store
let SEO_STORE: Record<string, SeoPageConfig> = {
  "/": {
    slug: "/",
    name: "Homepage (Hero & Trust Strip)",
    title: "Vision Lifts & Solutions | Premium Elevators in Karimnagar & Telangana",
    description: "Top elevator manufacturer in Telangana. Specialized in residential home lifts, commercial gearless MRL elevators, hospital bed lifts & 24/7 AMC service.",
    keywords: ["Elevator Company Karimnagar", "Lift Manufacturer Telangana", "Home Lifts Hyderabad", "MRL Elevators", "Vision Lifts", "Ramesh Vilasagar"],
    canonical: "https://visionlifts.com/",
    ogImage: "/images/hero-lobby.png",
    indexed: true,
    sitemap: true,
    schemaType: "LocalBusiness",
    lastUpdated: new Date().toISOString(),
  },
  "/telangana-network": {
    slug: "/telangana-network",
    name: "Telangana State Network (33 Districts)",
    title: "Telangana State Elevator Network | 33 Districts Helpline 9700 123 878",
    description: "Direct elevator engineer dispatch across all 33 districts of Telangana. 24/7 central helpline 9700 123 878 for Karimnagar, Hyderabad, Warangal & beyond.",
    keywords: ["Telangana Elevator Helpline", "Lift Service Warangal", "Elevators Nizamabad", "Karimnagar Lifts 9700123878", "District Dispatch Hubs"],
    canonical: "https://visionlifts.com/telangana-network",
    ogImage: "/images/telangana-enquiry-map.jpg",
    indexed: true,
    sitemap: true,
    schemaType: "LocalBusiness",
    lastUpdated: new Date().toISOString(),
  },
  "/book-survey": {
    slug: "/book-survey",
    name: "Book a Free Site Survey",
    title: "Book a Free Hoistway Site Survey | Vision Lifts & Solutions",
    description: "Zero-cost physical hoistway laser measurement by certified elevator engineers across Telangana. Receive free CAD drawings and itemized quotation.",
    keywords: ["Free Lift Site Survey", "Hoistway Measurement Telangana", "Elevator Pit Clearance CAD", "Laser Alignment IS 14665"],
    canonical: "https://visionlifts.com/book-survey",
    ogImage: "/images/cabin-study.png",
    indexed: true,
    sitemap: true,
    schemaType: "Service",
    lastUpdated: new Date().toISOString(),
  },
  "/quote-request": {
    slug: "/quote-request",
    name: "Instant Elevator Quotation",
    title: "Instant Elevator Price Quotation & CAD Estimates | Vision Lifts",
    description: "Get an accurate itemized quotation for passenger, glass panoramic, hydraulic or hospital elevators with zero hidden fees.",
    keywords: ["Elevator Cost Calculator", "Lift Price Telangana", "MRL Elevator Cost", "Karimnagar Elevator Estimates"],
    canonical: "https://visionlifts.com/quote-request",
    ogImage: "/images/commercial.png",
    indexed: true,
    sitemap: true,
    schemaType: "Product",
    lastUpdated: new Date().toISOString(),
  },
  "/services": {
    slug: "/services",
    name: "Services & Comprehensive AMC",
    title: "Elevator AMC Plans & Modernization | 24/7 Breakdown Support",
    description: "Gold Comprehensive and Silver AMC elevator maintenance packages, geared-to-gearless modernization, and certified safety inspections.",
    keywords: ["Elevator AMC Telangana", "Lift Modernization Karimnagar", "24/7 Lift Breakdown Service", "Safety License Renewal"],
    canonical: "https://visionlifts.com/services",
    ogImage: "/images/safety-panel.png",
    indexed: true,
    sitemap: true,
    schemaType: "Service",
    lastUpdated: new Date().toISOString(),
  },
  "/products": {
    slug: "/products",
    name: "Products & Elevator Series",
    title: "Elevator Models & B2B Lift Components | Vision Lifts & Solutions",
    description: "Explore VL-Home Luxe, Commercial MRL, Hydraulic Pitless, and industrial goods elevators, plus certified B2B elevator components.",
    keywords: ["Home Lift Models", "Hydraulic Lifts Hyderabad", "Glass Capsule Elevator", "Lift Motors & Controllers", "B2B Components"],
    canonical: "https://visionlifts.com/products",
    ogImage: "/images/residential.png",
    indexed: true,
    sitemap: true,
    schemaType: "Product",
    lastUpdated: new Date().toISOString(),
  },
  "/projects": {
    slug: "/projects",
    name: "Projects & Showcase Gallery",
    title: "Elevator Project Case Studies & Client Gallery | Vision Lifts",
    description: "Browse completed elevator installations across residential luxury villas, commercial towers, healthcare clinics, and factories in Telangana.",
    keywords: ["Elevator Installations Telangana", "Villa Lifts Karimnagar", "Hospital Lift Projects", "Commercial Elevator Portfolio"],
    canonical: "https://visionlifts.com/projects",
    ogImage: "/images/project-commercial.png",
    indexed: true,
    sitemap: true,
    schemaType: "Organization",
    lastUpdated: new Date().toISOString(),
  },
  "/safety-technology": {
    slug: "/safety-technology",
    name: "Safety & Technology Standards",
    title: "Safety Standards, ARD Systems & 8-Tier Shield | Vision Lifts",
    description: "Automatic Rescue Device (ARD), bidirectional governor, 36-beam infrared door curtains, and IS 14665 elevator compliance engineering.",
    keywords: ["Elevator Safety Telangana", "ARD Automatic Rescue Device", "Lift Safety Codes India", "Overspeed Governor IS 14665"],
    canonical: "https://visionlifts.in/safety-technology",
    ogImage: "/images/safety-panel.png",
    indexed: true,
    sitemap: true,
    schemaType: "Service",
    lastUpdated: new Date().toISOString(),
  },
  "/production-hub": {
    slug: "/production-hub",
    name: "Production Hub (B2B Manufacturing)",
    title: "Production Hub & B2B Lift Components | Vision Lifts & Solutions",
    description: "In-house elevator component manufacturing, traction machines, control panels, cabin fabrication, and B2B supply across Telangana.",
    keywords: ["Elevator Production Hub", "B2B Lift Components Telangana", "Elevator Control Panels", "Lift Cabin Manufacturing Karimnagar"],
    canonical: "https://visionlifts.in/production-hub",
    ogImage: "/images/production-hub.png",
    indexed: true,
    sitemap: true,
    schemaType: "Organization",
    lastUpdated: new Date().toISOString(),
  },
  "/solutions": {
    slug: "/solutions",
    name: "Elevator Solutions by Building Type",
    title: "Elevator Solutions for Villas, Apartments & Hospitals | Vision Lifts",
    description: "Tailored vertical transportation solutions for luxury villas, residential apartments, commercial towers, hospitals, hotels, and factories.",
    keywords: ["Villa Lift Solutions", "Commercial Elevator Solutions", "Hospital Bed Lift Solutions", "Industrial Freight Lifts"],
    canonical: "https://visionlifts.in/solutions",
    ogImage: "/images/residential.png",
    indexed: true,
    sitemap: true,
    schemaType: "Service",
    lastUpdated: new Date().toISOString(),
  },
  "/sl-series": {
    slug: "/sl-series",
    name: "SL Series (Villa & Home Lifts)",
    title: "SL Series Pitless Villa & Home Lifts | Vision Lifts & Solutions",
    description: "Near-pitless 150mm residential villa elevators running on 220V single-phase power with <48 dB whisper-quiet performance and ARD.",
    keywords: ["SL Series Home Lift", "150mm Pitless Villa Lift", "Single Phase Home Elevator Telangana"],
    canonical: "https://visionlifts.in/sl-series",
    ogImage: "/images/residential.png",
    indexed: true,
    sitemap: true,
    schemaType: "Product",
    lastUpdated: new Date().toISOString(),
  },
  "/vl-series": {
    slug: "/vl-series",
    name: "VL Series (Commercial MRL)",
    title: "VL Series Commercial Gearless MRL Elevators | Vision Lifts",
    description: "High-speed PMSM gearless MRL traction elevators up to 2.5 m/s for commercial towers, IT parks, and multi-storey apartments.",
    keywords: ["VL Series MRL Elevator", "Commercial Gearless Lift", "High Speed Passenger Elevator Telangana"],
    canonical: "https://visionlifts.in/vl-series",
    ogImage: "/images/commercial.png",
    indexed: true,
    sitemap: true,
    schemaType: "Product",
    lastUpdated: new Date().toISOString(),
  },
  "/rmg-series": {
    slug: "/rmg-series",
    name: "RMG Series (Hospital & Stretcher)",
    title: "RMG Series Hospital & Stretcher Elevators | Vision Lifts",
    description: "NBC 2016 compliant hospital bed and stretcher lifts with +/-2mm S-curve leveling, antibacterial SS cabins, and priority rescue.",
    keywords: ["RMG Series Hospital Lift", "Stretcher Elevator Telangana", "NBC 2016 Bed Lift"],
    canonical: "https://visionlifts.in/rmg-series",
    ogImage: "/images/hospital.png",
    indexed: true,
    sitemap: true,
    schemaType: "Product",
    lastUpdated: new Date().toISOString(),
  },
  "/cabins-finishes": {
    slug: "/cabins-finishes",
    name: "Cabins & Architectural Finishes",
    title: "Luxury Elevator Cabins & Finishes | Vision Lifts & Solutions",
    description: "Explore Rose Gold Titanium, Mirror Stainless Steel, Etched Designer Panels, and Panoramic Glass elevator cabin finishes.",
    keywords: ["Elevator Cabin Finishes", "Rose Gold Titanium Lift", "Panoramic Glass Elevator Cabin"],
    canonical: "https://visionlifts.in/cabins-finishes",
    ogImage: "/images/cabin-study.png",
    indexed: true,
    sitemap: true,
    schemaType: "Product",
    lastUpdated: new Date().toISOString(),
  },
  "/about": {
    slug: "/about",
    name: "About Vision Lifts (Since 2012)",
    title: "About Vision Lifts & Solutions | Engineering Excellence Since 2012",
    description: "Founded by Ramesh Vilasagar in 2012, Vision Lifts & Solutions delivers certified elevator manufacturing and 24/7 AMC across Telangana.",
    keywords: ["About Vision Lifts", "Ramesh Vilasagar", "Elevator Company Since 2012 Telangana"],
    canonical: "https://visionlifts.in/about",
    ogImage: "/images/hero-lobby.png",
    indexed: true,
    sitemap: true,
    schemaType: "Organization",
    lastUpdated: new Date().toISOString(),
  },
  "/b2b-enquiry": {
    slug: "/b2b-enquiry",
    name: "B2B Component Enquiry",
    title: "B2B Elevator Component & Partner Enquiry | Vision Lifts",
    description: "Request bulk pricing for lift controllers, traction machines, doors, and fabrication components from our Karimnagar Production Hub.",
    keywords: ["B2B Lift Enquiry", "Elevator Spare Parts Wholesale Telangana"],
    canonical: "https://visionlifts.in/b2b-enquiry",
    ogImage: "/images/production-hub.png",
    indexed: true,
    sitemap: true,
    schemaType: "Service",
    lastUpdated: new Date().toISOString(),
  },
  "/service-request": {
    slug: "/service-request",
    name: "24/7 Breakdown & Service Request",
    title: "Request Elevator Service or Emergency Rescue | Vision Lifts",
    description: "Log a maintenance, AMC inspection, or 24/7 emergency breakdown request anywhere in Telangana.",
    keywords: ["Elevator Service Request", "24/7 Lift Repair Telangana"],
    canonical: "https://visionlifts.in/service-request",
    ogImage: "/images/safety-panel.png",
    indexed: true,
    sitemap: true,
    schemaType: "Service",
    lastUpdated: new Date().toISOString(),
  },
  "/contact": {
    slug: "/contact",
    name: "Contact & Branches",
    title: "Contact Vision Lifts & Solutions | Karimnagar & Hyderabad Hubs",
    description: "Connect with our senior engineering team at Kisan Nagar, Karimnagar or Hyderabad Regional Hub. Call 24/7 helpline 9700 123 878.",
    keywords: ["Vision Lifts Contact", "Kisan Nagar Karimnagar Office", "Elevator Engineers Telangana", "9700 123 878 Hotline"],
    canonical: "https://visionlifts.in/contact",
    ogImage: "/images/hero-lobby.png",
    indexed: true,
    sitemap: true,
    schemaType: "LocalBusiness",
    lastUpdated: new Date().toISOString(),
  },
  "/privacy-policy": {
    slug: "/privacy-policy",
    name: "Privacy Policy",
    title: "Privacy Policy | Vision Lifts & Solutions",
    description: "How Vision Lifts & Solutions protects customer personal information, hoistway technical documents, and inquiry data.",
    keywords: ["Privacy Policy", "Vision Lifts Data Protection", "Customer Data Security"],
    canonical: "https://visionlifts.com/privacy-policy",
    ogImage: "/images/vision-lifts-logo.png",
    indexed: true,
    sitemap: true,
    schemaType: "Organization",
    lastUpdated: new Date().toISOString(),
  },
  "/terms": {
    slug: "/terms",
    name: "Terms of Service",
    title: "Terms & Conditions of Service | Vision Lifts & Solutions",
    description: "Terms and conditions governing elevator manufacturing contracts, AMC warranties, hoistway readiness, and payment schedules.",
    keywords: ["Terms of Service", "Elevator AMC Warranty Terms", "Contract Terms Telangana"],
    canonical: "https://visionlifts.com/terms",
    ogImage: "/images/vision-lifts-logo.png",
    indexed: true,
    sitemap: true,
    schemaType: "Organization",
    lastUpdated: new Date().toISOString(),
  },
};

export async function GET() {
  try {
    const dbPages = await getSeoConfigsFromFirestore();
    if (dbPages && dbPages.length > 0) {
      const merged: Record<string, SeoPageConfig> = { ...SEO_STORE };
      for (const p of dbPages) {
        merged[p.slug] = p;
      }
      return NextResponse.json({
        success: true,
        pages: Object.values(merged),
        storage: "firebase_firestore",
      });
    }
  } catch (err) {
    console.warn("Falling back to local SEO store:", err);
  }

  return NextResponse.json({
    success: true,
    pages: Object.values(SEO_STORE),
    storage: "in_memory_fallback",
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body || !body.slug) {
      return NextResponse.json({ success: false, error: "Missing page slug" }, { status: 400 });
    }

    const current = SEO_STORE[body.slug] || {
      slug: body.slug,
      name: body.name || body.slug,
      title: "",
      description: "",
      keywords: [],
      canonical: `https://visionlifts.com${body.slug}`,
      ogImage: "/images/hero-lobby.png",
      indexed: true,
      sitemap: true,
      schemaType: "LocalBusiness",
      lastUpdated: new Date().toISOString(),
    };

    const updatedConfig: SeoPageConfig = {
      ...current,
      ...body,
      lastUpdated: new Date().toISOString(),
    };

    SEO_STORE[body.slug] = updatedConfig;

    // Save to Firestore
    const savedToFirestore = await saveSeoConfigToFirestore(updatedConfig);

    return NextResponse.json({
      success: true,
      message: `SEO settings for ${body.slug} saved successfully.`,
      config: updatedConfig,
      persistedToDb: savedToFirestore,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
