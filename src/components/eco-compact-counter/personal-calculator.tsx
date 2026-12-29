"use client";

import { cn } from "@/lib/utils";
import {
  TIMEFRAMES,
  VEHICLES,
  usePersonalCalculator,
} from "@/data/usePersonalCalculator";
import { useState, type SubmitEvent } from "react";

const GAUGE_RADIUS = 30;
const GAUGE_CIRCUMFERENCE = 2 * Math.PI * GAUGE_RADIUS;

function clampPct(value: number, max: number) {
  if (max <= 0) return 0;
  return Math.max(0, Math.min(100, (value / max) * 100));
}

export default function PersonalCalculator() {
  const {
    dailyDistance,
    setDailyDistance,
    ridingDays,
    setRidingDays,
    vehicle,
    setVehicle,
    timeframe,
    setTimeframe,
    save,
    reset,
    result,
  } = usePersonalCalculator();

  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    await save();
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  const progress = ((ridingDays - 1) / 6) * 100;
  const co2Pct = clampPct(result.co2SavedKg, result.co2Target);
  const strokeOffset = GAUGE_CIRCUMFERENCE * (1 - co2Pct / 100);

  const barCards = [
    {
      label: "Fuel Saved",
      value: `${result.fuelSavedL.toFixed(1)} L`,
      pct: clampPct(result.fuelSavedL, result.fuelTarget),
      bar: "from-blue-300 to-cyan-200",
    },
    {
      label: "Money Saved",
      value: `$${result.moneySavedUsd.toFixed(0)}`,
      pct: clampPct(result.moneySavedUsd, result.moneyTarget),
      bar: "from-yellow-300 to-blue-300",
    },
    {
      label: "Trees Equivalent",
      value: `${result.treesEquivalent.toFixed(1)} trees`,
      pct: clampPct(result.treesEquivalent, result.treesTarget),
      bar: "from-blue-300 to-yellow-300",
    },
  ];

  return (
    <div className="relative mx-auto flex min-h-200 w-full max-w-250 flex-col overflow-hidden rounded-3xl border border-yellow-300/30 bg-mb-accent-600 p-6 shadow-[0_0_50px_rgba(253,224,71,0.18)] sm:p-10">
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blue-300/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-yellow-300/20 blur-3xl" />

      <div className="relative z-20 flex w-full flex-wrap items-center justify-between gap-4 border-b border-bw-neutral-0/15 pb-6">
        <h1 className="text-3xl font-bold tracking-wide text-blue-300 drop-shadow-[0_0_18px_rgba(147,197,253,0.75)] sm:text-4xl">
          Personal Eco-Impact Calculator
        </h1>

        <span className="inline-flex items-center gap-3 rounded-full border border-yellow-300/50 bg-yellow-300/10 px-5 py-2 text-xl font-semibold tracking-wider text-green-300 shadow-[0_0_20px_rgba(253,224,71,0.35)] sm:text-2xl">
          <span className="relative flex h-3.5 w-3.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-300 opacity-75" />
            <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-green-300 shadow-[0_0_10px_rgba(253,224,71,1)]" />
          </span>
          Verified Rider
        </span>
      </div>

      <span className="mt-5 text-xl font-semibold tracking-tight text-bw-neutral-0 drop-shadow-[0_0_14px_rgba(255,255,255,0.45)] sm:text-2xl">
        Estimate how much CO₂, fuel, and money you save by riding your Mark Bike
      </span>

      <form
        onSubmit={handleSubmit}
        className="mt-5 flex flex-col gap-5 rounded-2xl border border-yellow-300/30 bg-mb-accent-600 p-6 shadow-[0_0_30px_rgba(253,224,71,0.12)]"
      >
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <label
              htmlFor="daily-distance"
              className="text-2xl font-semibold tracking-wide text-blue-300"
            >
              Daily distance
            </label>
            <span className="text-2xl font-medium text-yellow-300">km / day</span>
          </div>

          <input
            id="daily-distance"
            type="number"
            min={1}
            max={200}
            value={dailyDistance}
            onChange={(e) => setDailyDistance(Number(e.target.value) || 0)}
            placeholder="e.g. 10"
            className="w-full rounded-xl border border-bw-neutral-0/20 bg-black/30 px-4 py-3 text-2xl font-bold text-bw-neutral-0 outline-none transition-all placeholder:text-bw-neutral-0/30 focus:border-yellow-300 focus:shadow-[0_0_16px_rgba(253,224,71,0.4)]"
          />
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <label
              htmlFor="riding-days"
              className="text-2xl font-semibold tracking-wide text-blue-300"
            >
              Riding Days
            </label>
            <span className="text-2xl font-medium text-yellow-300">
              {ridingDays} {ridingDays === 1 ? "day" : "days"} / week
            </span>
          </div>

          <div className="relative flex h-6 items-center">
            <div className="h-2.5 w-full rounded-full bg-black/50" />

            <div
              className="pointer-events-none absolute left-0 h-2.5 rounded-full bg-gradient-to-r from-blue-300 to-yellow-300 shadow-[0_0_14px_rgba(253,224,71,0.65)] transition-all duration-150"
              style={{ width: `${progress}%` }}
            />

            <input
              id="riding-days"
              type="range"
              min={1}
              max={7}
              step={1}
              value={ridingDays}
              onChange={(e) => setRidingDays(Number(e.target.value))}
              className="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-transparent outline-none [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-bw-neutral-0 [&::-moz-range-thumb]:bg-yellow-300 [&::-moz-range-thumb]:shadow-[0_0_16px_rgba(253,224,71,0.95)] [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-bw-neutral-0 [&::-webkit-slider-thumb]:bg-yellow-300 [&::-webkit-slider-thumb]:shadow-[0_0_16px_rgba(253,224,71,0.95)]"
            />
          </div>

          <div className="flex justify-between px-1 text-sm font-medium">
            {[1, 2, 3, 4, 5, 6, 7].map((day) => {
              const passed = day <= ridingDays;
              return (
                <span
                  key={day}
                  className={
                    day === ridingDays
                      ? "scale-110 font-bold text-yellow-300 drop-shadow-[0_0_8px_rgba(253,224,71,0.85)] transition-all"
                      : passed
                        ? "font-semibold text-blue-300 transition-all"
                        : "text-bw-neutral-0/40 transition-all"
                  }
                >
                  {day}
                </span>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-2xl font-semibold tracking-wide text-blue-300">
            Replaced Vehicle
          </span>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {VEHICLES.map((item) => {
              const active = vehicle === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setVehicle(item.id)}
                  className={cn(
                    "cursor-pointer rounded-xl border px-3 py-3 text-center transition-all",
                    active
                      ? "border-yellow-300 bg-yellow-300/15 text-bw-neutral-0 shadow-[0_0_18px_rgba(253,224,71,0.4)]"
                      : "border-bw-neutral-0/20 bg-black/30 text-bw-neutral-0/75 hover:border-blue-300/60 hover:text-blue-300"
                  )}
                >
                  <div className="text-2xl font-bold">{item.label}</div>
                  <div className="mt-0.5 text-xl text-yellow-300">
                    ~{item.factor} kg CO₂/km
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-2xl font-semibold tracking-wide text-blue-300">
            Timeframe
          </span>

          <div className="grid grid-cols-3 gap-2 rounded-xl border border-bw-neutral-0/15 bg-black/30 p-1">
            {TIMEFRAMES.map((item) => {
              const active = timeframe === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTimeframe(item.id)}
                  className={cn(
                    "cursor-pointer rounded-lg py-2.5 text-2xl font-bold transition-all",
                    active
                      ? "bg-blue-300 text-bw-neutral-900 shadow-[0_0_16px_rgba(147,197,253,0.65)]"
                      : "text-bw-neutral-0/75 hover:text-bw-neutral-0"
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-bw-neutral-0/15 pt-5">
          <div className="min-h-6 text-sm font-medium text-green-300">
            {savedNotice && "Saved to your account."}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                reset();
                setSavedNotice(false);
              }}
              className="cursor-pointer rounded-xl border border-bw-neutral-0/25 bg-black/30 px-5 py-3 text-lg font-semibold text-bw-neutral-0/80 transition-all hover:border-blue-300/60 hover:text-blue-300"
            >
              Reset
            </button>

            <button
              type="submit"
              className="cursor-pointer rounded-xl border border-yellow-300 bg-yellow-300 px-7 py-3 text-lg font-bold text-bw-neutral-900 shadow-[0_0_22px_rgba(253,224,71,0.65)] transition-all hover:brightness-105 active:scale-[0.99]"
            >
              Save & Confirm
            </button>
          </div>
        </div>
      </form>

      <div className="relative z-10 mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col justify-between rounded-2xl border border-yellow-300/40 bg-black/25 p-5 shadow-[0_0_24px_rgba(253,224,71,0.16)]">
          <span className="text-sm font-semibold tracking-wider text-blue-300 uppercase">
            CO₂ Saved
          </span>

          <div className="my-2 flex items-center gap-3">
            <div className="relative flex h-18 w-18 shrink-0 items-center justify-center">
              <svg
                className="h-full w-full -rotate-90 overflow-visible"
                viewBox="0 0 76 76"
              >
                <circle
                  cx="38"
                  cy="38"
                  r={GAUGE_RADIUS}
                  fill="none"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="7"
                />
                <circle
                  cx="38"
                  cy="38"
                  r={GAUGE_RADIUS}
                  fill="none"
                  stroke="#fde047"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={GAUGE_CIRCUMFERENCE}
                  strokeDashoffset={strokeOffset}
                  className="drop-shadow-[0_0_10px_rgba(253,224,71,0.9)] transition-all duration-500"
                />
              </svg>
              <span className="absolute text-xs font-bold text-yellow-300 tabular-nums">
                {Math.round(co2Pct)}%
              </span>
            </div>

            <div className="min-w-0 tabular-nums">
              <div className="truncate text-2xl font-bold text-bw-neutral-0">
                {result.co2SavedKg.toFixed(1)} kg
              </div>
              <div className="text-xs text-blue-300/80">
                {result.timeframeLabel}
              </div>
            </div>
          </div>
        </div>

        {barCards.map((item) => (
          <div
            key={item.label}
            className="flex flex-col justify-between rounded-2xl border border-yellow-300/30 bg-black/25 p-5 shadow-[0_0_24px_rgba(147,197,253,0.12)]"
          >
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-sm font-semibold tracking-wider text-blue-300 uppercase">
                {item.label}
              </span>
              <span className="text-xs font-medium text-yellow-300 tabular-nums">
                {Math.round(item.pct)}%
              </span>
            </div>

            <div className="my-2 text-2xl font-bold text-bw-neutral-0 tabular-nums">
              {item.value}
            </div>

            <div className="h-2.5 w-full overflow-hidden rounded-full bg-bw-neutral-0/10">
              <div
                style={{ width: `${item.pct}%` }}
                className={cn(
                  "h-full rounded-full bg-gradient-to-r shadow-[0_0_14px_rgba(253,224,71,0.45)] transition-all duration-500",
                  item.bar
                )}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}