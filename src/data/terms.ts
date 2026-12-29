export type TermSection = {
  id: string;
  category: "pdpa" | "bike" | "circular";
  title: string;
  summary: string;
  items: string[];
};

export type TermsMeta = {
  brandName: string;
  version: string;
  lastUpdated: string;
  contactEmail: string;
  contactPhone: string;
};

export const CATEGORY_LABEL = {
  pdpa: "PDPA & Privacy",
  bike: "Bike Purchase",
  circular: "Circular Program",
};

export const CATEGORY_STYLE = {
  pdpa: "bg-sky-500/20 text-sky-200 border-sky-400/40",
  bike: "bg-amber-500/20 text-amber-200 border-amber-400/40",
  circular: "bg-emerald-500/20 text-emerald-200 border-emerald-400/40",
};

export const TERMS_META: TermsMeta = {
  brandName: "Mark Bike",
  version: "v1.0",
  lastUpdated: "December 2026",
  contactEmail: "circular@markbike.com",
  contactPhone: "(503) 555-0194",
};

export const TERMS_AND_CONDITIONS: TermSection[] = [
  // =========================================================
  // 1. PDPA & DATA PRIVACY
  // =========================================================
  {
    id: "pdpa-collection",
    category: "pdpa",
    title: "1. Personal Data Collection (PDPA)",
    summary:
      "We collect only the personal data necessary to process orders, provide warranty service, and coordinate Circular Program activities.",
    items: [
      "Information collected may include your name, phone number, email address, shipping address, order history, and program registration details.",
      "Payment card details entered during checkout are used solely to complete the transaction and are not stored in plain text on our servers.",
      "Local browser storage (such as cart items and purchase status) is used strictly to preserve your checkout experience across pages.",
    ],
  },
  {
    id: "pdpa-disclosure",
    category: "pdpa",
    title: "2. Purpose of Use & Data Disclosure",
    summary:
      "Your data is processed transparently and will never be sold to third parties.",
    items: [
      "We use your data to fulfill bike orders, arrange deliveries, provide after-sales support, and manage Circular Program scheduling.",
      "Data may be disclosed strictly on a need-to-know basis to authorized service partners (e.g., logistics couriers, certified payment processors, or legal authorities when required by law).",
      "Event photos or community highlights from Eco-Tourism Rides, Cleanups, or Bootcamps will only be published with appropriate notice and opt-out respect.",
    ],
  },
  {
    id: "pdpa-rights",
    category: "pdpa",
    title: "3. Data Subject Rights & Retention",
    summary:
      "Under applicable privacy laws (including PDPA), you retain full control over your personal information.",
    items: [
      "You have the right to request access, correction, deletion, restriction of processing, or withdrawal of consent for your personal data at any time.",
      "We retain order and program records only for as long as needed to fulfill service obligations, warranty coverage, or legal requirements.",
      `To exercise your privacy rights, contact us at ${TERMS_META.contactEmail} or call ${TERMS_META.contactPhone}.`,
    ],
  },

  // =========================================================
  // 2. BIKE PURCHASE TERMS & CONDITIONS
  // =========================================================
  {
    id: "bike-orders-pricing",
    category: "bike",
    title: "4. Bike Orders, Pricing & Payment",
    summary:
      "All orders are subject to availability and confirmation upon successful payment.",
    items: [
      "Prices displayed on the website are listed in USD unless otherwise stated and exclude optional accessories or special delivery fees if applicable.",
      "Your order is confirmed once payment is authorized. If an item becomes unavailable, we will notify you promptly to offer an alternative or a full refund.",
      "Order summaries shown in your cart may change until checkout is completed.",
    ],
  },
  {
    id: "bike-delivery-returns",
    category: "bike",
    title: "5. Delivery, Warranty & Returns",
    summary:
      "We stand behind the quality of our bikes with clear return and warranty coverage.",
    items: [
      "Bikes are inspected prior to dispatch. Please inspect your package upon arrival and report any transit damage within 48 hours.",
      "Unused bikes in original condition may be eligible for return or exchange within 14 days of delivery, subject to inspection.",
      "Manufacturing defects on frames and core components are covered under our standard limited warranty. Normal wear and tear (tires, brake pads, chains, cables) and accidental crash damage are excluded.",
    ],
  },
  {
    id: "bike-safety",
    category: "bike",
    title: "6. Rider Safety & Kids' Bikes Notice",
    summary:
      "Safe assembly and protective gear are essential before every ride.",
    items: [
      "Riders are responsible for wearing appropriate safety gear (including a certified helmet) and following local traffic laws.",
      "For kids' models, adult supervision is strictly required during assembly, fitting, and riding.",
      "Mark Bike is not liable for injuries or property damage resulting from improper maintenance, unauthorized modifications, or unsafe riding.",
    ],
  },

  // =========================================================
  // 3. CIRCULAR PROGRAM & ACTIVITY TERMS
  // =========================================================
  {
    id: "circular-trade-in-refurb",
    category: "circular",
    title: "7. Bike Trade-In & Parts Refurbishment",
    summary:
      "Valuations and restoration eligibility are finalized after physical inspection at Portland Hub.",
    items: [
      "Trade-In credit quotes (up to 20% credit toward a new ride) are estimates until our mechanics inspect the frame, drivetrain, and safety condition in person.",
      "By trading in a bike, you confirm legal ownership and that the bike is free of theft claims or liens.",
      "Refurbished or reconditioned parts may show minor cosmetic wear and carry a limited service guarantee based on the scope of restoration.",
    ],
  },
  {
    id: "circular-dropoff",
    category: "circular",
    title: "8. Battery & Gear Recycling Drop-off",
    summary:
      "Responsible disposal keeps hazardous materials out of landfills.",
    items: [
      "Worn-out batteries and riding gear dropped off at Portland Hub must be handed in during regular business hours.",
      "Do not drop off leaking, severely swollen, or fire-damaged lithium batteries without notifying hub staff first.",
      "Once accepted for recycling, ownership transfers to Mark Bike's recycling program and items cannot be retrieved.",
    ],
  },
  {
    id: "circular-rides-bootcamp",
    category: "circular",
    title: "9. Eco-Tourism Rides, Cleanups & Pro Race Bootcamp",
    summary:
      "Participation in outdoor cycling events involves inherent physical and environmental risks.",
    items: [
      "All participants must bring a roadworthy bike, wear a helmet, and follow the instructions of ride leaders and hub staff.",
      "Eco-Tourism Rides and Cleanup Campaigns follow strict leave-no-trace guidelines; participants agree to respect local trails, wildlife, and communities.",
      "Pro Race Bootcamp participants confirm they are physically fit for high-intensity riding and may be asked to provide a health clearance note prior to starting.",
      "Event schedules, routes, or dates may be adjusted or postponed due to severe weather or safety conditions.",
    ],
  },
];

export const getTermsByCategory = (category: TermSection["category"]) =>
  TERMS_AND_CONDITIONS.filter((section) => section.category === category);