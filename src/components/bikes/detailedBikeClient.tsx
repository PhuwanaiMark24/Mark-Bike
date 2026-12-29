"use client";

import { useRouter } from "next/navigation";
import DetailedBike from "@/components/bikes/detailedBike";
import type { BikeItem } from "@/data/bikes";
import { upsertCartItem } from "@/lib/cart-client";

export function DetailedBikeClient({ bike }: { bike: BikeItem }) {
  const router = useRouter();

  const handlePurchase = async () => {
    await upsertCartItem(bike.id, 1);
    router.push("/checkout");
  };

  return <DetailedBike bike={bike} onPurchase={handlePurchase} />;
}


