export type MetricItem = {
  label: string;
  value: string;
  pct: number;
  bar: string;
};

export const METRICS: MetricItem[] = [
  { label: "Fuel Saved", value: "7,940 L", pct: 72, bar: "from-blue-300 to-cyan-200" },
  { label: "Distance Ridden", value: "94,100 km", pct: 86, bar: "from-yellow-300 to-amber-200" },
  { label: "Trees Equivalent", value: "840 trees", pct: 64, bar: "from-blue-300 to-yellow-300" },
  { label: "Money Saved", value: "$8,200", pct: 79, bar: "from-yellow-300 to-blue-300" },
  { label: "Active Riders", value: "1,240 riders", pct: 58, bar: "from-blue-200 to-blue-400" },
];

export const CO2_PROGRESS = 78;
export const RADIUS = 74;