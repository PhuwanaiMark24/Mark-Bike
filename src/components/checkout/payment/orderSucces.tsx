"use client";

import { useEffect, useState } from "react";
import { Check, Copy, ExternalLink } from "lucide-react";
import { generateUpsTrackingNumber } from "@/lib/utils";


type OrderSuccessCardProps = {
    trackingNumber?: string;
    courierName?: string;
    trackingUrl?: string;
};

export function OrderSuccessCard({
    trackingNumber,
    courierName = "UPS",
    trackingUrl = "https://www.ups.com/track",
}: OrderSuccessCardProps) {
    const [code, setCode] = useState(trackingNumber ?? "");
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (trackingNumber) {
            setCode(trackingNumber);
        }   else {
            setCode(generateUpsTrackingNumber());
        }
    }, [trackingNumber]);

    const handleCopy = () => {
        if (!code) return;
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="mx-auto w-full max-w-md rounded-3xl bg-bw-neutral-0 px-8 py-9 text-center shadow-2xl">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600">
            <Check className="h-8 w-8" aria-hidden="true" />
        </div>

        <h1 className="mt-4 text-3xl font-bold text-mb-accent-900">
            Order Confirmed
        </h1>
        <p className="mt-2 text-xl text-bw-neutral-600">
            We have received your order and prepared it for shipment.
        </p>

        <div className="mt-6 rounded-2xl border border-bw-neutral-200 bg-bw-neutral-50 p-4">
            <p className="text-2xl text-bw-neutral-600">
            Tracking Number ({courierName})
            </p>
            <div className="mt-2 flex items-center justify-center gap-3">
            <span className="text-xl font-bold tracking-wider text-bw-neutral-900">
                {code || "Generating..."}
            </span>
            <button
                type="button"
                onClick={handleCopy}
                disabled={!code}
                aria-label="Copy tracking number"
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-bw-neutral-300 bg-white px-3 py-1 text-xl font-medium text-bw-neutral-800 transition hover:bg-bw-neutral-100 disabled:opacity-50"
            >
                {copied ? (
                <>
                    <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    <span>Copied</span>
                </>
                ) : (
                <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy</span>
                </>
                )}
            </button>
            </div>
        </div>

        <a
            href={trackingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-mb-secondary-900 py-2.5 text-2xl font-semibold text-bw-neutral-0 transition hover:bg-mb-primary-500"
        >
            <span>Track on {courierName}</span>
            <ExternalLink className="h-5 w-5" aria-hidden="true" />
        </a>
        </div>
    );
}