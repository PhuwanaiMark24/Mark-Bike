"use client";

import { useState } from "react";
import { BikeItem } from "../../data/bikes";

type MoreDeatailedBikeProps = {
    bike: BikeItem;
}

type SectionKey = "overview" | "description" | "specs";

export default function MoreDetailedBike({bike} : MoreDeatailedBikeProps){

    const [active, setActive] = useState<SectionKey>("overview");

    const cardBase = "flex flex-col rounded-xl bg-bw-gradient-900 p-5 text-left transition duration-200 border cursor-pointer";

    return (    
        <div className="mx-auto grid max-w-6xl grid-cols-2 items-start justify-center gap-6">
        <div className="m-12 flex h-40 w-120 flex-col gap-6 p-5">
            <div className="rounded-xl bg-bw-gradient-900 p-5 font-semibold shadow-[0_12px_32px_rgba(0,0,0,0.35)] ring-1 ring-bw-neutral-0/15">
                <div
                    tabIndex={0}
                    onMouseEnter={() => setActive("overview")}
                    onFocus={() => setActive("overview")}
                    className={`${cardBase} min-h-40 justify-between space-y-8 ${
                    active === "overview"
                        ? "border-mb-secondary-300 ring-2 ring-mb-secondary-300/60"
                        : "border-transparent opacity-85 hover:opacity-100"
                    }`}
                >
                    <div className="flex items-center justify-between gap-3">
                    <span className="text-5xl font-bold tracking-tight text-mb-primary-900 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                        {bike.id}
                    </span>
                    <span className="rounded-full border border-mb-secondary-300/40 bg-mb-primary-900/70 px-3 py-1 text-[18px] font-semibold tracking-widest text-bw-neutral-0 uppercase">
                        Overview
                    </span>
                    </div>

                    <span className="text-3xl font-semibold text-bw-neutral-600">
                    {bike.name}
                    </span>
                </div>
            </div>

            <div className="items-center justify-center rounded-xl bg-bw-gradient-900 p-5 shadow-[0_12px_32px_rgba(0,0,0,0.35)] ring-1 ring-bw-neutral-0/15">
                <div
                    tabIndex={0}
                    onMouseEnter={() => setActive("description")}
                    onFocus={() => setActive("description")}
                    className={`${cardBase} min-h-28 items-center justify-center ${
                    active === "description"
                        ? "border-mb-secondary-300 ring-2 ring-mb-secondary-300/60"
                        : "border-transparent opacity-85 hover:opacity-100"
                    }`}
                >
                    <h1 className="text-center text-3xl font-semibold tracking-wide text-bw-neutral-600">
                        Please Check Description
                    </h1>
                </div>
            </div>

            <div className="items-center justify-center rounded-xl bg-bw-gradient-900 p-5 shadow-[0_12px_32px_rgba(0,0,0,0.35)] ring-1 ring-bw-neutral-0/15">
                <div
                    tabIndex={0}
                    onMouseEnter={() => setActive("specs")}
                    onFocus={() => setActive("specs")}
                    className={`${cardBase} min-h-28 items-center justify-center ${
                    active === "specs"
                        ? "border-mb-secondary-300 ring-2 ring-mb-secondary-300/60"
                        : "border-transparent opacity-85 hover:opacity-100"
                    }`}
                >
                    <h1 className="text-center text-3xl font-semibold tracking-wide text-bw-neutral-300">
                        Please Check Specs
                    </h1>
                </div>
            </div>
        </div>

        <div className="m-10 flex h-150 w-150 flex-col overflow-y-auto rounded-xl bg-mb-secondary-600 bg-bw-gradient-900 p-6 shadow-[0_18px_45px_rgba(0,0,0,0.45)] ring-1 ring-bw-neutral-0/20">
            {active === "overview" && (
                <div className="space-y-4">
                    <p className="text-4xl font-semibold tracking-[0.2em] text-mb-primary-900 uppercase">
                        Overview - {bike.id}
                    </p>
                    
                    <h2 className="border-b border-bw-neutral-0/15 pb-3 text-3xl font-bold text-bw-neutral-900">
                        {bike.name}
                    </h2>

                    <p className="border-l-2 border-mb-secondary-300 pl-3.5 text-2xl italic text-bw-neutral-600">
                        &ldquo;{bike.tagline}&rdquo;
                    </p>

                    <div className="flex w-full min-w-0 flex-nowrap items-center gap-2 pt-2 font-medium text-[clamp(0.75rem,1.4vw,1.5rem)]">
                        <span className="shrink-0 whitespace-nowrap rounded-full bg-mb-primary-900 px-3 py-1 text-bw-neutral-0">
                            {bike.category}
                        </span>
                        <span className="min-w-0 truncate whitespace-nowrap rounded-full bg-mb-accent-900 px-3 py-1 text-bw-neutral-0">
                            {bike.colorway}
                        </span>
                        <span className="shrink-0 whitespace-nowrap rounded-full border border-mb-secondary-300 px-3 py-1 font-semibold text-bw-neutral-900">
                            ${bike.price.toLocaleString()}
                        </span>
                    </div>

                    <div className="group relative mt-5 overflow-hidden rounded-2xl border border-bw-neutral-200/80 bg-gradient-to-br from-bw-neutral-50 via-white to-bw-neutral-100 p-4 shadow-sm transition-all duration-300 hover:border-mb-secondary-300/60 hover:shadow-md">
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(234,179,8,0.08),transparent_70%)]" />

                        <div className="relative aspect-[19/10] w-full overflow-hidden rounded-xl">
                            <img
                                src={bike.image}
                                alt={bike.name}
                                className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                            />
                        </div>
                    </div>
                </div>
            )}

            {active === "description" && (
                <div className="space-y-4">
                <p className="text-4xl font-semibold tracking-[0.2em] text-mb-primary-500 uppercase">
                    Description
                </p>
                <h2 className="border-b border-bw-neutral-0/15 pb-3 text-3xl font-bold text-bw-neutral-900">
                    {bike.name}
                </h2>
                <p className="text-xl leading-relaxed text-bw-neutral-600">
                    {bike.description}
                </p>

                <div className="space-y-2.5 pt-2">
                    {bike.highlights.map((highlight, idx) => (
                    <p
                        key={highlight}
                        className="flex items-start gap-2.5 rounded-lg border border-bw-neutral-0/10 bg-black/20 px-3.5 py-2 text-xl leading-relaxed text-bw-neutral-0"
                    >
                        <span className="font-mono text-xl font-bold text-mb-secondary-0">
                        {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{highlight}</span>
                    </p>
                    ))}
                </div>
                </div>
            )}

            {active === "specs" && (
                <div className="space-y-4">
                    <p className="text-4xl font-semibold tracking-[0.2em] text-mb-accent-900 uppercase">
                        Technical Specs
                    </p>
                    <h2 className="border-b border-bw-neutral-0/15 pb-3 text-4xl font-bold text-bw-neutral-900">
                        Specifications
                    </h2>
                    <ul className="space-y-2.5 text-xl text-bw-neutral-0">
                    {Object.entries(bike.specs).map(([label, value], idx) => (
                        <li
                        key={label}
                        className="flex items-center justify-between gap-4 rounded-lg border border-bw-neutral-0/15 bg-black/25 px-4 py-2.5"
                        >
                        <div className="flex items-center gap-3">
                            <span className="font-mono text-xl font-bold text-mb-secondary-0">
                            {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span className="capitalize text-yellow-300">{label}</span>
                        </div>
                        <span className="text-right text-bw-neutral-0">{value}</span>
                        </li>
                    ))}
                    </ul>
                </div>
            )}
            </div>
        </div>
    );
}

