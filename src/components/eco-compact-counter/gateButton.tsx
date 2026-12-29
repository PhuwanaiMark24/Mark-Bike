"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { buttonVariants } from "../ui/button";

export function GateButton() {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);
  const [checking, setChecking] = useState(false);

  const handleClick = async () => {
    setChecking(true);
    try {
        const res = await fetch("/api/orders");
        if (!res.ok) {
            setShowModal(true);
            return;
        }

        const data = await res.json();
        const hasPurchased =
            Array.isArray(data?.orders) && data.orders.length > 0;

        if (hasPurchased) {
            router.push("/eco-impact-counter/personal-calculator");
        } else {
            setShowModal(true);
        }
    } catch {
        setShowModal(true);
    } finally {
        setChecking(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        disabled={checking}
        className={cn(
          buttonVariants({ variant: "outline" }),
          "relative h-11 cursor-pointer rounded-full border-2 border-yellow-300 bg-yellow-300/15 px-6 py-6 text-2xl font-semibold text-bw-neutral-0 shadow-[0_0_24px_rgba(253,224,71,0.55),inset_0_0_12px_rgba(147,197,253,0.25)] transition-all duration-300 hover:scale-105 hover:bg-bw-neutral-0 hover:text-mb-primary-900 hover:shadow-[0_0_32px_rgba(253,224,71,0.9),0_0_48px_rgba(147,197,253,0.5)] disabled:opacity-60"
        )}
      >
        {checking ? "Checking..." : "Personal Calculator"}
      </button>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
          <div className="rounded-3xl bg-mb-accent-600 p-6 text-center text-white">
            <p className="text-2xl font-bold">You should buy our product.</p>
            <button
              onClick={() => setShowModal(false)}
              className="mt-4 rounded-full bg-yellow-300 px-5 py-2 text-black text-2xl"
            >
              close
            </button>
          </div>
        </div>
      )}
    </>
  );
}