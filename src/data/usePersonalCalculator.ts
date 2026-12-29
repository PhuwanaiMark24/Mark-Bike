"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

export const VEHICLES = [
  { id: "motorcycle", label: "Motorcycle", factor: 0.1, fuelPerKm: 0.035 },
  { id: "car", label: "Car (Gasoline)", factor: 0.19, fuelPerKm: 0.08 },
  { id: "suv", label: "SUV / Pickup", factor: 0.25, fuelPerKm: 0.11 },
] as const;

export const TIMEFRAMES = [
  { id: "weekly", label: "Weekly", weeks: 1 },
  { id: "monthly", label: "Monthly", weeks: 4.33 },
  { id: "yearly", label: "Yearly", weeks: 52 },
] as const;

export type VehicleId = (typeof VEHICLES)[number]["id"];
export type TimeframeId = (typeof TIMEFRAMES)[number]["id"];

const FUEL_PRICE_USD = 1.4;

const DEFAULT_VALUES = {
  dailyDistance: 10,
  ridingDays: 5,
  vehicle: "car" as VehicleId,
  timeframe: "monthly" as TimeframeId,
};

export function usePersonalCalculator() {
  const [dailyDistance, setDailyDistance] = useState(DEFAULT_VALUES.dailyDistance);
  const [ridingDays, setRidingDays] = useState(DEFAULT_VALUES.ridingDays);
  const [vehicle, setVehicle] = useState<VehicleId>(DEFAULT_VALUES.vehicle);
  const [timeframe, setTimeframe] = useState<TimeframeId>(DEFAULT_VALUES.timeframe);

  useEffect(() => {
    fetch("/api/calculator")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const parsed = data?.calculator;
        if (!parsed) return;

        if (typeof parsed.dailyDistance === "number") {
          setDailyDistance(parsed.dailyDistance);
        }
        if (typeof parsed.ridingDays === "number") {
          setRidingDays(parsed.ridingDays);
        }
        if (VEHICLES.some((v) => v.id === parsed.vehicle)) {
          setVehicle(parsed.vehicle);
        }
        if (TIMEFRAMES.some((t) => t.id === parsed.timeframe)) {
          setTimeframe(parsed.timeframe);
        }
      })
      .catch(() => {
        // ignore fetch error
      });
  }, []);

  const save = useCallback(async () => {
    await fetch("/api/calculator", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ dailyDistance, ridingDays, vehicle, timeframe }),
    });
  }, [dailyDistance, ridingDays, vehicle, timeframe]);


  const reset = useCallback(async () => {
    setDailyDistance(DEFAULT_VALUES.dailyDistance);
    setRidingDays(DEFAULT_VALUES.ridingDays);
    setVehicle(DEFAULT_VALUES.vehicle);
    setTimeframe(DEFAULT_VALUES.timeframe);

    await fetch("/api/calculator", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(DEFAULT_VALUES),
    });
  }, []);

  const result = useMemo(() => {
    const selectedVehicle = VEHICLES.find((v) => v.id === vehicle) ?? VEHICLES[1];
    const selectedTimeframe =
      TIMEFRAMES.find((t) => t.id === timeframe) ?? TIMEFRAMES[1];
    const weeks = selectedTimeframe.weeks;

    const totalKm = Math.max(0, dailyDistance) * Math.max(0, ridingDays) * weeks;
    const co2SavedKg = totalKm * selectedVehicle.factor;
    const fuelSavedL = totalKm * selectedVehicle.fuelPerKm;
    const moneySavedUsd = fuelSavedL * FUEL_PRICE_USD;
    const treesEquivalent = co2SavedKg / 21;

    return {
      totalKm,
      co2SavedKg,
      fuelSavedL,
      moneySavedUsd,
      treesEquivalent,
      co2Target: 12 * weeks,
      fuelTarget: 5 * weeks,
      moneyTarget: 7 * weeks,
      treesTarget: 0.6 * weeks,
      timeframeLabel: selectedTimeframe.label,
    };
  }, [dailyDistance, ridingDays, vehicle, timeframe]);

  return {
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
  };
}