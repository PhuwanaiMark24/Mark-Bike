"use client"

import { useState } from "react"
import { Switch } from "../ui/switch"

type TermsPurchaseProps = {
    onPurchase: () => void;
};

export function TermsPurchase({ onPurchase } : TermsPurchaseProps){
    const [accepted, setAccepted] = useState(false);

    return (
        <div className="flex flex-col items-center gap-4">
            <label className="flex cursor-pointer items-center gap-3 select-none">
                <Switch
                checked={accepted}
                onCheckedChange={setAccepted}
                aria-label="Accept Terms & Conditions"
                className="h-16 w-32 border-0 bg-mb-accent-900/85 data-[state=checked]:bg-mb-primary-900 [&>span]:h-12 [&>span]:w-6 [&>span]:bg-[#fff8e7] [&>span]:data-[state=checked]:translate-x-8"
                />
                <span className="font-serif text-4xl italic tracking-wide text-bw-neutral-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]">
                Accept Terms &amp; Conditions
                </span>
            </label>

            <button
                type="button"
                disabled={!accepted}
                onClick={onPurchase}
                className="rounded-full border border-black/25 bg-[#f7a88a] px-14 py-2.5 text-4xl font-medium text-bw-neutral-900 shadow-[inset_0_-3px_6px_rgba(0,0,0,0.18),0_4px_12px_rgba(0,0,0,0.3)] transition hover:brightness-105 active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-45"
            >
                Purchase
            </button>
        </div>
    );
}
