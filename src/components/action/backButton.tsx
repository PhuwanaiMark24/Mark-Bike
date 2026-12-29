"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"


export function BackButton() {
    const router = useRouter();

    return (
        <button type="button" onClick={() => router.back()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-yellow-500/60 px-4 py-2 text-3xl font-medium text-yellow-500 transition hover:bg-yellow-500/40"
        >
            <ArrowLeft className="h-8 w-8" aria-hidden="true" />
            <span>Back</span>
        </button>
    );
}