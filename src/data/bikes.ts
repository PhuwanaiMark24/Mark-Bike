
export type BikeSpecs = {
  frame: string;
  wheelSize: string;
  weight: string;
  gears: string;
  brakes: string;
  recommendedHeight: string;
  warranty: string;
};

export type BikeItem = {
  id: string;
  name: string;
  tagline: string;
  image: string;
  price: number;
  category: "Kids" | "Balance" | "Performance" | "Commuter";
  colorway: string;
  description: string;
  highlights: string[];
  specs: BikeSpecs;
};

export const featuredBikes: BikeItem[] = [
  {
    id: "KBS18",
    name: "Kent Bicycles Sparkles 18",
    tagline: "Lightweight joy built for first adventures.",
    image: "/figma/sparkles.png",
    price: 5900,
    category: "Kids",
    colorway: "Pearl Pink & Cloud White",
    description:
      "A lightweight 18-inch kids' bicycle engineered for smooth, confident neighborhood rides. Featuring easy-reach brake levers, a protective full chainguard, and balanced geometry, Sparkles 18 makes every ride safe and fun.",
    highlights: [
      "Low stand-over frame geometry for easy mounting",
      "Full-coverage chainguard to protect shoes and clothing",
      "Tool-free quick-release seat clamp",
      "Non-slip pedals and soft ergonomic handlebar grips",
    ],
    specs: {
      frame: "Lightweight High-Tensile Steel (Low-Step)",
      wheelSize: "18 inch",
      weight: "9.4 kg",
      gears: "Single-Speed",
      brakes: "Front Caliper & Rear Coaster Brake",
      recommendedHeight: "105 – 125 cm (Ages 5–8)",
      warranty: "5-Year Frame / 1-Year Components",
    },
  },
  {
    id: "VESKR",
    name: "VESCO Kiddo Rider",
    tagline: "Master balance first. Ride everywhere next.",
    image: "/figma/vesco.webp",
    price: 4500,
    category: "Balance",
    colorway: "Forest Moss & Warm Cream",
    description:
      "A sturdy, beginner-friendly balance and starter rider designed to help young children develop natural coordination, steering control, and confidence before transitioning to pedals.",
    highlights: [
      "Wide pneumatic tires that absorb sidewalk bumps",
      "Integrated steering limiter prevents sharp spins",
      "Padded handlebar stem cover for added safety",
      "Scratch-resistant matte powder coat finish",
    ],
    specs: {
      frame: "Reinforced Eco-Alloy 6061",
      wheelSize: "12 inch",
      weight: "4.1 kg",
      gears: "Direct-Push Balance (No Chain)",
      brakes: "Child-Sized Rear Drum Brake",
      recommendedHeight: "85 – 105 cm (Ages 2–5)",
      warranty: "5-Year Frame / 1-Year Components",
    },
  },
  {
    id: "BLNVC",
    name: "Black Lightning VC",
    tagline: "Stealth silhouette. Instant city acceleration.",
    image: "/figma/black-lightning.png",
    price: 12900,
    category: "Performance",
    colorway: "Obsidian Matte Black",
    description:
      "A sleek, bold black frame engineered for responsive handling, crisp shifting, and effortless speed across busy urban streets and open bike lanes.",
    highlights: [
      "Double-butted alloy frame for snappy acceleration",
      "Internal cable routing shields lines from rain and dust",
      "Dual mechanical disc brakes for wet-weather stopping",
      "Reflective decals integrated into the seatstays",
    ],
    specs: {
      frame: "Double-Butted 6061 Aluminum",
      wheelSize: "700c x 32mm",
      weight: "10.6 kg",
      gears: "8-Speed Wide-Range Drivetrain",
      brakes: "Dual Mechanical Disc Brakes (160mm)",
      recommendedHeight: "160 – 185 cm",
      warranty: "Lifetime Frame / 2-Year Components",
    },
  },
  {
    id: "WRSTG",
    name: "White Riddle STG",
    tagline: "Minimalist lines. Effortless flow on every incline.",
    image: "/figma/white-riddle.png",
    price: 11400,
    category: "Commuter",
    colorway: "Chalk White & Brushed Terracotta",
    description:
      "A minimalist white commuter offering agile, upright comfort on both flat boulevards and gentle slopes—crafted for calm, stylish daily travel.",
    highlights: [
      "Upright comfort geometry reduces wrist and back fatigue",
      "Puncture-resistant city tires with reflective sidewalls",
      "Rear rack and fender mounting bosses",
      "Anti-rust stainless hardware for humid climates",
    ],
    specs: {
      frame: "Chromoly-Blended Comfort Alloy",
      wheelSize: "700c x 35mm",
      weight: "11.2 kg",
      gears: "7-Speed Smooth Urban Drivetrain",
      brakes: "Alloy Dual-Pivot Caliper Brakes",
      recommendedHeight: "155 – 180 cm",
      warranty: "Lifetime Frame / 2-Year Components",
    },
  },
];

export function getBikeById(bikeId: string): BikeItem | undefined {
  return featuredBikes.find((bike) => bike.id === bikeId);
}