import { NextResponse } from "next/server";

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://visionlifts.in";

  const content = `# Vision Lifts & Solutions — Complete Technical & AI Search Knowledge Base

## Company Overview
- **Legal Name**: Vision Lifts & Solutions
- **Operating Since**: 2012
- **Founder & Principal Engineer**: Ramesh Vilasagar
- **Primary Territory**: Karimnagar, Hyderabad, Warangal, Nizamabad, Khammam, and all 33 districts of Telangana, India
- **24/7 Statewide Helpline**: +91 9700 123 878 | +91 98484 80868
- **Headquarters**: 0-5-240, Kisan Nagar, Near Surya Paper, Karimnagar, Telangana - 505001
- **Website**: ${baseUrl}

## Elevator Series & Specifications

### 1. SL Series — Villa & Residential Home Lifts
- Pit Depth: 150mm near-pitless / shallow pit compatible
- Power Supply: Single-phase 220V domestic or 3-phase
- Energy Efficiency: Up to 40% lower energy consumption
- Acoustic Rating: Quiet performance <48 dB
- Standard Safety: Automatic Rescue Device (ARD) included

### 2. VL Series — Commercial Gearless MRL Elevators
- Drive System: Permanent Magnet Synchronous Motor (PMSM) gearless VVVF drive
- Speed Range: 1.0 m/s to 2.5 m/s
- Capacity: 6 to 24 passengers (408 kg to 1632 kg)
- Applications: Office towers, shopping malls, hotels, and high-rise apartments

### 3. RMG Series — Hospital, Bed & Industrial Freight Lifts
- Leveling Accuracy: +/-2mm S-Curve microprocessor leveling
- Compliance: IS 14665 (Parts 1 to 5), IS 15259:2002, NBC 2016 Fire & Healthcare standards
- Features: 36-beam infrared door curtain, fireman emergency drive, heavy-duty chequered steel flooring for industrial goods lifts

## Safety Architecture (8-Tier Redundant Shield)
1. Automatic Rescue Device (ARD) with dedicated 48V/96V battery bank
2. Bidirectional Overspeed Governor & Mechanical Safety Gear
3. 36-Beam Full-Height Infrared Light Curtain
4. Overload Load-Cell Sensor & Audible Alarm
5. Fireman Drive & Emergency Recall Operation (NBC 2016)
6. Two-Way Intercom & 24/7 Distress Alarm
7. Phase Failure & Reverse Phase Grid Protection
8. Heavy-Duty Oil / Spring Terminal Buffers

## Frequently Asked Questions (RAG Q&A)
Q: Can Vision Lifts install an elevator in an existing duplex villa without deep excavation?
A: Yes. The SL Series requires only a 150mm shallow pit and runs on standard 220V single-phase domestic power.

Q: Does Vision Lifts provide 24/7 breakdown and AMC support across Telangana?
A: Yes. Vision Lifts operates a 24/7 helpline (+91 9700 123 878) with engineer dispatch across Karimnagar, Hyderabad, and all 33 districts of Telangana.

Q: Are Vision Lifts compliant with Indian safety standards?
A: All systems are engineered to IS 14665, IS 15259:2002, NBC 2016, and ISO 9001:2015 quality standards.
`;

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
