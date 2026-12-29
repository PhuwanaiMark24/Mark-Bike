export type CircularProgram = {
  id: string;
  title: string;
  summary: string;
  badge: string;
  contactNote: string;
  image: string; 
};

export const CIRCULAR_PROGRAMS: CircularProgram[] = [
  {
    id: "trade-in",
    title: "Bike Trade-In",
    summary: "Bring in your old bike for a valuation and get credit toward a new ride.",
    badge: "Up to 20% credit",
    contactNote: "Schedule a bike inspection before visiting the hub.",
    image: "/figma/Bike Trade-In.webp", 
  },
  {
    id: "parts-refurb",
    title: "Parts Refurbishment",
    summary: "Send used frames or components for certified restoration and reconditioning.",
    badge: "Circular parts",
    contactNote: "Share your model details and a few photos in advance.",
    image: "/figma/Parts Refurbishment.webp",
  },
  {
    id: "battery-recycle",
    title: "Battery & Gear Drop-off",
    summary: "Drop off worn-out batteries and riding gear for safe, responsible recycling.",
    badge: "Eco drop-off",
    contactNote: "Drop off anytime during regular business hours.",
    image: "/figma/Battery&GearDrop-off.webp",
  },
  {
    id: "eco-tourism",
    title: "Eco-Tourism Rides",
    summary: "Guided, leave-no-trace cycling trips exploring nature trails and local communities.",
    badge: "Green route",
    contactNote: "Check upcoming trip dates and meeting points in advance.",
    image: "/figma/Eco-Tourism Rides.webp",
  },
  {
    id: "cleanup-campaign",
    title: "Cleanup & Eco Campaign",
    summary: "Community group rides focused on trail cleanups and plastic-reduction awareness.",
    badge: "Community action",
    contactNote: "Register to reserve gloves and cleanup gear at the starting point.",
    image: "/figma/Cleanup&EcoCampaign.webp",
  },
  {
    id: "hardcore-race-camp",
    title: "Pro Race Bootcamp",
    summary: "High-intensity cycling camp covering endurance, speed, climbing, and race nutrition.",
    badge: "Intensive camp",
    contactNote: "Bring a race-ready bike and a health clearance note before camp starts.",
    image: "/figma/Pro Race Bootcamp.webp",
  },
];

export const HUB_CONTACT = {
  phoneDisplay: "(503) 555-0194",
  phoneHref: "tel:+15035550194",
  email: "circular@markbike.com",
  address: "742 NW Flanders St, Suite 210, Portland, OR 97209, USA",
  hours: "Mon–Sat 09:00–18:00 (PST)",
  mapsQuery: "742 NW Flanders St, Portland, OR 97209",
};