import Link from "next/link";
import { Lock } from "lucide-react";

export function UnauthorizedPage() {
  return (
    <div className="flex min-h-[70vh] w-full flex-col items-center justify-center px-6 py-16 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full border border-amber-400/30 bg-amber-500/10 text-amber-300">
        <Lock className="h-10 w-10" aria-hidden="true" />
      </div>
      <p className="mt-6 text-sm font-semibold tracking-widest text-amber-300 uppercase">
        Access Restricted
      </p>
      <h1 className="mt-2 text-3xl font-bold text-white md:text-4xl">
        Sign In Required
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-white/70">
        Please sign in to your account to view this page and manage your orders.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/sign-in"
          className="rounded-full bg-yellow-400 px-6 py-2.5 text-sm font-semibold text-neutral-900 transition hover:brightness-105"
        >
          Sign In
        </Link>
        <Link
          href="/mark-bike"
          className="rounded-full border border-white/25 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}