"use client";

import Link from "next/link";
import type { BikeItem } from "../../data/bikes";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { TermsPurchase } from "./termsPurchase";

const LineCurly = () => (
  <svg
    viewBox="0 0 600 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className="my-4 h-4 w-full text-bw-neutral-0/55"
    preserveAspectRatio="none"
  >
    <path
      d="M0 9 L12 4 L24 14 L36 3 L48 13 L60 5 L72 14 L84 4 L96 13 L108 5 L120 14 L132 3 L144 13 L156 5 L168 14 L180 4 L192 13 L204 5 L216 14 L228 4 L240 13 L252 5 L264 14 L276 4 L288 13 L300 5 L312 14 L324 4 L336 13 L348 5 L360 14 L372 4 L384 13 L396 5 L408 14 L420 4 L432 13 L444 5 L456 14 L468 4 L480 13 L492 5 L504 14 L516 4 L528 13 L540 5 L552 14 L564 4 L576 13 L588 5 L600 9"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);


type DeatailedBikeProps = {
    bike: BikeItem;
    onPurchase: () => void;
}

export default function DetailedBike({bike, onPurchase} : DeatailedBikeProps){
    return (
        <div className="grid grid-cols-2 justify-center mt-5">
            <div className="flex flex-col w-130 h-150 p-5 bg-mb-accent-600 rounded-xl">
                <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 rounded-full border border-bw-neutral-0/25 bg-bw-neutral-600/80 px-3.5 py-1.5 text-xl font-medium tracking-wide text-bw-neutral-0 backdrop-blur-sm">
                        <span className="h-4 w-4 rounded-full bg-mb-secondary-300" />
                            {bike.colorway}
                        </span>

                        <span className="rounded-full bg-mb-accent-900 px-3.5 py-1.5 text-xl font-semibold tracking-wider text-bw-neutral-0 uppercase">
                        {bike.category}
                        </span>
                    </div>

                    <div className="group relative overflow-hidden rounded-3xl border border-bw-neutral-0/20 bg-gradient-to-b from-bw-neutral-0 to-mb-secondary-0/35 p-6 shadow-lg">
                        <img
                        src={bike.image}
                        alt={bike.name}
                        className="aspect-[12/10] w-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                    </div>
                
                    <blockquote className="flex items-center gap-3.5 rounded-r-xl border-l-4 border-mb-secondary-300 bg-bw-neutral-600/55 px-4 py-3 backdrop-blur-sm">
                    <p className="text-xl font-medium italic tracking-wide text-bw-neutral-0">
                        &ldquo;{bike.tagline}&rdquo;
                    </p>
                    </blockquote>
                </div>
            </div>
            
            <div className="flex flex-col w-150 h-105 p-5 bg-mb-secondary-600 rounded-xl">
                <div className="flex items-center justify-between gap-4">
                    <div className="text-4xl font-semibold text-bw-neutral-0">
                    {bike.name}
                    </div>
                    <div className="shrink-0 text-4xl font-bold text-yellow-300">
                    {`$ ${bike.price}`}
                    </div>
                </div>
                <LineCurly/>

                <div style={{ fontFamily: "var(--font-script), cursive" }} className="text-3xl text-yellow-100">
                    {bike.description}
                </div>

                <Link
                    href={`/bikes/${bike.id}/moreDetailed`} className={cn(buttonVariants({ variant: "outline" }),
                    "m-5 p-6 h-11 rounded-full border-2 border-bw-neutral-0 bg-transparent px-6 text-2xl font-semibold text-bw-neutral-0 transition-all hover:bg-bw-neutral-0 hover:text-mb-primary-900"
                    )}
                >
                    More Detailed
                </Link>

                <Link
                    href={`/terms`} className={cn(buttonVariants({ variant: "outline" }),
                        "m-5 inline-flex items-center justify-center rounded-xl border-2 border-t-4 border-l-4 border-yellow-500 bg-blue-500 px-6 py-4 text-2xl font-semibold text-red-300 shadow-[4px_4px_0px_0px_rgba(234,179,8,1)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-bw-neutral-0 hover:text-red-500 hover:shadow-[2px_2px_0px_0px_rgba(234,179,8,1)]"
                    )}
                >
                    Terms & Condition 
                </Link>

                <div className="mt-10">
                    <div className="mt-10">
                        <TermsPurchase onPurchase={onPurchase} />
                    </div>
                </div>
            </div>
        </div>
    );
}