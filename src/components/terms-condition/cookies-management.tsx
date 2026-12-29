"use client";

import { useState } from "react";
import Link from "next/link";
import { TERMS_META } from "@/data/terms";

export default function CookiesManagementContent() {
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
  };

  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-12 text-white xl:max-w-5xl">
      <div className="mb-10 border-b border-white/15 pb-6">
        <p className="text-xl font-semibold tracking-widest text-yellow-400 uppercase">
          {TERMS_META.brandName} · Preferences
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          Cookies Management
        </h1>
        <p className="mt-2 text-xl text-white/65">
          Choose which cookies you allow us to use.
        </p>
      </div>

      <div className="space-y-6">
        <section className="flex items-start justify-between gap-4 rounded-2xl border border-white/15 bg-white/5 p-6 xl:p-8">
          <div>
            <h2 className="text-2xl font-semibold">1. Necessary Cookies</h2>
            <p className="mt-2 text-xl text-white/75">
              Required for login, cart, and checkout. Cannot be turned off.
            </p>
          </div>
          <input
            type="checkbox"
            checked
            disabled
            className="mt-1 h-5 w-5 accent-emerald-400"
          />
        </section>

        <section className="flex items-start justify-between gap-4 rounded-2xl border border-white/15 bg-white/5 p-6 xl:p-8">
          <div>
            <h2 className="text-2xl font-semibold">2. Analytics Cookies</h2>
            <p className="mt-2 text-xl text-white/75">
              Help us understand which bikes and pages are popular.
            </p>
          </div>
          <input
            type="checkbox"
            checked={analytics}
            onChange={(e) => {
              setAnalytics(e.target.checked);
              setSaved(false);
            }}
            className="mt-1 h-5 w-5 cursor-pointer accent-yellow-400"
          />
        </section>

        <section className="flex items-start justify-between gap-4 rounded-2xl border border-white/15 bg-white/5 p-6 xl:p-8">
          <div>
            <h2 className="text-2xl font-semibold">3. Marketing Cookies</h2>
            <p className="mt-2 text-xl text-white/75">
              Used to remember your preferences and show relevant offers.
            </p>
          </div>
          <input
            type="checkbox"
            checked={marketing}
            onChange={(e) => {
              setMarketing(e.target.checked);
              setSaved(false);
            }}
            className="mt-1 h-5 w-5 cursor-pointer accent-yellow-400"
          />
        </section>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xl text-emerald-300">
          {saved ? "Preferences saved!" : ""}
        </p>
        <button
          type="button"
          onClick={handleSave}
          className="cursor-pointer rounded-full bg-yellow-400 px-6 py-2.5 text-xl font-semibold text-neutral-900 transition hover:brightness-105"
        >
          Save Preferences
        </button>
      </div>

      <div className="mt-8 text-center text-xl text-white/65">
        Read more in our{" "}
        <Link href="/privacy-policy" className="text-sky-400 hover:underline">
          Privacy Policy
        </Link>{" "}
        and{" "}
        <Link href="/terms" className="text-yellow-400 hover:underline">
          Terms &amp; Conditions
        </Link>
        .
      </div>
    </div>
  );
}