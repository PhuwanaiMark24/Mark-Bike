import { Bike } from "lucide-react";

export function LoadingPage() {
  return (
    <div className="flex min-h-[70vh] w-full flex-col items-center justify-center px-6 py-16 text-center">
      <div className="relative flex h-20 w-20 items-center justify-center">
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-white/15 border-t-yellow-400" />
        <Bike className="h-9 w-9 animate-pulse text-yellow-400" aria-hidden="true" />
      </div>
      <h2 className="mt-6 text-xl font-semibold tracking-wide text-white">
        Loading...
      </h2>
      <p className="mt-2 text-sm text-white/65">
        Preparing your Mark Bike experience.
      </p>
    </div>
  );
}
