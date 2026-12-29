import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-slate-950 px-6 py-16 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/15 bg-white/5 text-yellow-400">
        <Compass className="h-10 w-10" aria-hidden="true" />
      </div>

      <p className="mt-6 text-3xl font-semibold tracking-widest text-yellow-400 uppercase">
        Error 404
      </p>

      <h1 className="mt-2 text-3xl font-bold text-white md:text-4xl">
        Page Not Found
      </h1>

      <p className="mt-3 max-w-md text-xl leading-relaxed text-white/70">
        The route you are looking for doesn&apos;t exist or may have been moved.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/mark-bike"
          className="rounded-full bg-yellow-400 px-6 py-2.5 text-xl font-semibold text-neutral-900 transition hover:brightness-105"
        >
          Back to Home
        </Link>
        <Link
          href="/bikes"
          className="rounded-full border border-white/25 px-6 py-2.5 text-xl font-semibold text-white transition hover:bg-white/10"
        >
          Browse Bikes
        </Link>
      </div>
    </div>
  );
}