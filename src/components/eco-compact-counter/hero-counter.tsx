"use client";

import { useEffect, useState } from "react";
import { METRICS, CO2_PROGRESS, RADIUS } from "../../data/eco-compact";
import { TIMEFRAMES, VEHICLES } from "../../data/usePersonalCalculator";
import { GateButton } from "./gateButton";

const FUEL_PRICE_USD = 1.4;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const BASE_CO2_KG = 18420;

function parseNumber(str: string) {
  return Number(str.replace(/[^0-9.]/g, "")) || 0;
}

export default function HeroCounter() {
  const [personal, setPersonal] = useState({
    co2Kg: 0,
    fuelL: 0,
    distanceKm: 0,
    trees: 0,
    moneyUsd: 0,
    co2BonusPct: 0,
  });

  useEffect(() => {
    
    fetch("/api/calculator")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const saved = data?.calculator;
        if(!saved) return;

        const v = VEHICLES.find((item) => item.id === saved.vehicle) ?? VEHICLES[1];
        const t = TIMEFRAMES.find((item) => item.id === saved.timeframe) ?? TIMEFRAMES[1];
        const totalKm = Math.max(0, saved.dailyDistance) * Math.max(0, saved.ridingDays) * t.weeks;
        const co2Kg = totalKm * v.factor;
        const fuelL = totalKm * v.fuelPerKm;

        setPersonal({
          co2Kg,
          fuelL,
          distanceKm: totalKm,
          trees: co2Kg / 21,
          moneyUsd: fuelL * FUEL_PRICE_USD,
          co2BonusPct: Math.min(20, Math.round(co2Kg / 25)),
        });
      })
    .catch(() => {
      // ignore invalid JSON
    });
  }, []);

  const co2Progress = Math.min(100, CO2_PROGRESS + personal.co2BonusPct);
  const strokeOffset = CIRCUMFERENCE * (1 - co2Progress / 100);
  const totalCo2Kg = Math.round(BASE_CO2_KG + personal.co2Kg);

  const metrics = METRICS.map((item) => {
    const base = parseNumber(item.value);
    if (item.label === "Fuel Saved") {
      return { ...item, value: `${Math.round(base + personal.fuelL).toLocaleString()} L` };
    }
    if (item.label === "Distance Ridden") {
      return { ...item, value: `${Math.round(base + personal.distanceKm).toLocaleString()} km` };
    }
    if (item.label === "Trees Equivalent") {
      return { ...item, value: `${Math.round(base + personal.trees).toLocaleString()} trees` };
    }
    if (item.label === "Money Saved") {
      return { ...item, value: `$${Math.round(base + personal.moneyUsd).toLocaleString()}` };
    }
    return item;
  });

  return (
    <div className="relative mx-auto flex h-150 w-250 flex-col overflow-hidden rounded-3xl border border-yellow-300/30 bg-mb-accent-600 p-10 shadow-[0_0_50px_rgba(253,224,71,0.18)]">
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blue-300/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-yellow-300/20 blur-3xl" />

      <div className="relative z-20 flex w-full items-center justify-between gap-4 border-b border-bw-neutral-0/15 pb-6">
        <h1 className="text-5xl font-bold tracking-wide text-blue-300 drop-shadow-[0_0_18px_rgba(147,197,253,0.75)]">
          COMMUNITY IMPACT
        </h1>

        <span className="inline-flex items-center gap-3 rounded-full border border-yellow-300/50 bg-yellow-300/10 px-5 py-2 text-2xl font-semibold tracking-wider text-yellow-300 shadow-[0_0_20px_rgba(253,224,71,0.35)]">
          <span className="relative flex h-3.5 w-3.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-300 opacity-75" />
            <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-yellow-300 shadow-[0_0_10px_rgba(253,224,71,1)]" />
          </span>
          Live Community
        </span>
      </div>

      <div className="relative z-20 flex w-full justify-between pt-8">
        <span className="text-4xl font-semibold tracking-tight text-bw-neutral-0 drop-shadow-[0_0_14px_rgba(255,255,255,0.45)]">
          Mark Bike Eco-Impact Counter
        </span>

        <div className="relative inline-flex">
          <span className="pointer-events-none absolute -inset-1 animate-ping rounded-full border-2 border-yellow-300/60 opacity-75" />
          <GateButton />
        </div>
      </div>

      <div className="relative z-10 mt-4 h-1 w-60 rounded-full bg-gradient-to-r from-blue-300 via-yellow-300 to-transparent pt-2 shadow-[0_0_12px_rgba(147,197,253,0.7)]" />

      <div className="relative z-10 mt-8 grid flex-1 grid-cols-1 items-center gap-10 md:grid-cols-12">
        <div className="flex flex-col items-center justify-center md:col-span-5">
          <div className="relative flex h-72 w-72 items-center justify-center">
            <svg className="h-full w-full -rotate-90 overflow-visible" viewBox="0 0 180 180">
              <circle
                cx="90"
                cy="90"
                r={RADIUS}
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="16"
              />
              <circle
                cx="90"
                cy="90"
                r={RADIUS}
                fill="none"
                stroke="#fde047"
                strokeWidth="16"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={strokeOffset}
                className="drop-shadow-[0_0_12px_rgba(253,224,71,0.9)] transition-all duration-700"
              />
            </svg>

            <div className="absolute flex flex-col items-center text-center tabular-nums">
              <span className="text-2xl font-semibold tracking-widest text-blue-300 uppercase">
                CO₂ Saved
              </span>
              <span className="mt-1 text-3xl font-bold text-bw-neutral-0 drop-shadow-[0_0_12px_rgba(255,255,255,0.5)]">
                {totalCo2Kg.toLocaleString()} kg
              </span>
              <span className="text-2xl font-medium text-yellow-300">
                {co2Progress}% target
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5 md:col-span-7">
          {metrics.map((item) => (
            <div key={item.label} className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2 tabular-nums">
                <span className="text-xl font-medium tracking-wide text-blue-300">
                  {item.label}
                </span>
                <span className="text-xl font-bold text-bw-neutral-0">
                  {item.value}
                </span>
              </div>

              <div className="h-2.5 w-full overflow-hidden rounded-full bg-bw-neutral-0/10">
                <div
                  style={{ width: `${item.pct}%` }}
                  className={`h-full rounded-full bg-gradient-to-r ${item.bar} shadow-[0_0_14px_rgba(253,224,71,0.45)] transition-all duration-700`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}