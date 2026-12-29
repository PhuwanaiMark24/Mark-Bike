"use client";

import { useRouter } from "next/navigation";
import DetailedBike from "@/components/bikes/detailedBike";
import type { BikeItem } from "@/data/bikes";
import { fetchCartItems, upsertCartItem } from "@/lib/cart-client";

export function DetailedBikeClient({ bike }: { bike: BikeItem }) {
  const router = useRouter();

  const handlePurchase = async () => {
    const items = await fetchCartItems();
    const inCart = items.find((item) => item.bikeId === bike.id)?.amount ?? 0;
    await upsertCartItem(bike.id, inCart + 1);
    router.push("/checkout");
  };

  return <DetailedBike bike={bike} onPurchase={handlePurchase} />;
}


