import { NextResponse } from "next/server";

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://visionlifts.in";

  const content = `# Vision Lifts & Solutions

> Premier elevator manufacturer, installer, and 24/7 AMC service provider serving Karimnagar, Hyderabad, and all 33 districts of Telangana since 2012.

## Core Offerings
- **SL Series (Home & Villa Lifts)**: Near-pitless 150mm residential elevators, 220V single-phase compatible, whisper-quiet <48 dB operation.
- **VL Series (Commercial MRL)**: High-speed gearless PMSM traction elevators up to 2.5 m/s for commercial towers, IT parks, and malls.
- **RMG Series (Hospital & Stretcher Lifts)**: NBC 2016 compliant bed & stretcher elevators with +/-2mm S-curve leveling.
- **Cabins & Architectural Finishes**: Rose Gold Titanium, Mirror Stainless Steel, and Panoramic Glass cabins.
- **Production Hub (B2B)**: Direct supply of lift controllers, traction machines, doors, and hoistway components.
- **Services & AMC**: 24/7 emergency breakdown rescue, Gold/Silver AMC maintenance plans, and geared-to-gearless modernization.

## Key Links
- [Homepage](${baseUrl}/)
- [Products & Series](${baseUrl}/products)
- [Solutions](${baseUrl}/solutions)
- [Production Hub](${baseUrl}/production-hub)
- [Services & AMC](${baseUrl}/services)
- [Projects Portfolio](${baseUrl}/projects)
- [Safety & Technology](${baseUrl}/safety-technology)
- [Book Free Site Survey](${baseUrl}/book-survey)
- [Telangana Network (33 Districts)](${baseUrl}/telangana-network)
- [Full Technical Knowledge Base](${baseUrl}/llms-full.txt)

## Contact
- **Founder & Principal Engineer**: Ramesh Vilasagar
- **24/7 Helpline**: +91 9700 123 878
- **Headquarters**: 0-5-240, Kisan Nagar, Near Surya Paper, Karimnagar, Telangana - 505001
`;

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
