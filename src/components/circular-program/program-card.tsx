"use client";

import { useState } from "react";
import { CIRCULAR_PROGRAMS, HUB_CONTACT, type CircularProgram } from "@/data/program";

export default function ProgramCard(){

    const [selected, setSelected] = useState<CircularProgram | null>(null);

    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        HUB_CONTACT.mapsQuery
    )}`;

    return (
        <section className="relative overflow-hidden min-h-screen w-full rounded-none bg-[#c19a95] px-0 py-0 bg-bw-gradient-900">
            <div className="w-full px-6 py-10">
                <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-blue-300/25 blur-3xl" />
                
                <div className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-yellow-300/20 blur-3xl" />

                <div className="relative z-20 flex w-full items-center justify-between gap-4 border-b-2 border-red-700/50 pb-6">
                    <h1 className="text-5xl font-bold tracking-wide text-red-700 drop-shadow-[0_0_18px_rgba(147,197,253,0.75)]">
                    Portland Hub
                    </h1>

                    <span className="inline-flex items-center gap-3 rounded-full border border-red-300/50 bg-red-300/10 px-5 py-2 text-3xl font-bold tracking-wider text-red-500 shadow-[0_0_20px_rgba(253,224,71,0.35)]">
                        <svg
                            viewBox="0 0 24 24"
                            className="h-7 w-7 shrink-0 animate-[spin_6s_linear_infinite] fill-none stroke-current"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                            <path d="M21 3v6h-6" />
                        </svg>
                        6 Active Programs
                    </span>

                </div>

                <p className="mt-6 text-3xl text-red-600 justfy-start">
                    Pick a program, check the details, and reach out to join.
                </p>

                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {CIRCULAR_PROGRAMS.map((program) => (
                    <button
                        key={program.id}
                        type="button"
                        onClick={() => setSelected(program)}
                        className="group relative flex aspect-[3/4] cursor-pointer flex-col justify-end overflow-hidden rounded-3xl border border-white/15 bg-black/40 p-6 text-left shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-red-300/60"
                    >

                        <img
                            src={program.image}
                            alt={program.title}
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10" />

                        <span className="absolute top-4 left-4 z-10 rounded-full border border-white/25 bg-black/45 px-3.5 py-1 text-xs font-semibold tracking-wider text-amber-200 uppercase backdrop-blur-md">
                            {program.badge}
                        </span>

                        <div className="relative z-10 flex flex-col gap-2">
                            <h2 style={{ fontFamily: "var(--font-script), cursive" }} className="text-4xl font-bold tracking-tight text-white drop-shadow-sm">
                            {program.title}
                            </h2>
                            <p className="text-sm leading-relaxed text-white/85">
                            {program.summary}
                            </p>

                            <div className="mt-2 flex items-center justify-between border-t border-white/15 pt-3 text-sm font-medium text-white/75">
                                <span>{program.contactNote}</span>
                            </div>
                        </div>
                    </button>
                ))}
                </div>
            </div>

            {selected && (
                <div
                onClick={() => setSelected(null)}
                className="fixed inset-0 z-40 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
                >
                <div
                    onClick={(e) => e.stopPropagation()}
                    className="w-150 space-y-4 rounded-3xl border border-white/20 bg-zinc-900 p-6 text-white shadow-2xl"
                >
                    <div className="flex items-start justify-between gap-4">
                    <div>
                        <span className="text-4xl font-semibold tracking-wider text-amber-300 uppercase">
                        {selected.badge}
                        </span>
                        <h3 className="mt-1 text-4xl font-bold">{selected.title}</h3>
                    </div>
                    <button
                        type="button"   
                        onClick={() => setSelected(null)}
                        className="cursor-pointer rounded-full bg-white/10 px-3 py-1 text-xl hover:bg-white/20"
                    >
                        ✕
                    </button>
                    </div>

                    <p className="text-xl text-white/80">{selected.contactNote}</p>

                    <div className="space-y-2 rounded-2xl border border-white/10 bg-black/30 p-4 text-xl">
                    <div>
                        <span className="text-white/60">Phone: </span>
                        <a
                        href={HUB_CONTACT.phoneHref}
                        className="font-semibold text-amber-300 underline"
                        >
                        {HUB_CONTACT.phoneDisplay}
                        </a>
                    </div>
                    <div>
                        <span className="text-white/60">Email: </span>
                        <span>{HUB_CONTACT.email}</span>
                    </div>
                    <div>
                        <span className="text-white/60">Hours: </span>
                        <span>{HUB_CONTACT.hours}</span>
                    </div>
                    <div>
                        <span className="text-white/60">Address: </span>
                        <span>{HUB_CONTACT.address}</span>
                    </div>
                    </div>

                    <div className="flex gap-3 pt-1">
                    <a
                        href={HUB_CONTACT.phoneHref}
                        className="flex-1 rounded-xl bg-amber-300 py-2.5 text-center text-2xl font-bold text-zinc-900 hover:brightness-105"
                    >
                        Call Now
                    </a>
                    <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 rounded-xl border border-white/25 py-2.5 text-center text-2xl font-semibold hover:bg-white/10"
                    >
                        Open Maps
                    </a>
                    </div>
                </div>
                </div>
            )}
        </section>
    );
}
