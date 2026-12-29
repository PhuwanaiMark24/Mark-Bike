"use client";

import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

type ErrorPageProps = {
  error?: Error & { digest?: string };
  reset?: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-slate-950 px-6 py-16 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/15 bg-white/5 text-yellow-400">
        <AlertTriangle className="h-10 w-10" aria-hidden="true" />
      </div>
      <p className="mt-6 text-3xl font-semibold tracking-widest text-yellow-400 uppercase">
        Something Went Wrong
      </p>
      <h1 className="mt-2 text-3xl font-bold text-white md:text-4xl">
        Unexpected Error
      </h1>
      <p className="mt-3 max-w-md text-xl leading-relaxed text-white/70">
        {error?.message || "We ran into a problem while loading this page. Please try again."}
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {reset && (
          <button
            type="button"
            onClick={reset}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-yellow-400 px-6 py-2.5 text-xl font-semibold text-neutral-900 transition hover:brightness-105"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Try Again
          </button>
        )}
        <Link
          href="/mark-bike"
          className="rounded-full border border-white/25 px-6 py-2.5 text-xl font-semibold text-white transition hover:bg-white/10"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}