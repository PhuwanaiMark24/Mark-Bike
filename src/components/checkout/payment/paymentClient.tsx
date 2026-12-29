"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getBikeById } from "../../../data/bikes";
import { PaymentForm } from "@/components/checkout/payment/paymentForm";
import { OrderSuccessCard } from "@/components/checkout/payment/orderSucces";
import { fetchCartItems } from "@/lib/cart-client";

export default function PaymentPage() {
  const router = useRouter();
  const [total, setTotal] = useState<number | null>(null);
  const [totalAmount, setTotalAmount] = useState(0);
  const [isPaid, setIsPaid] = useState(false);
  const [trackingNumber, setTrackingNumber] = useState<string | undefined>();

  useEffect(() => {
    if (isPaid) return;

    fetchCartItems().then((items) => {
      const mapped = items
        .map((item) => {
          const bike = getBikeById(item.bikeId);
          return bike ? { bike, amount: item.amount } : null;
        })
        .filter((r): r is NonNullable<typeof r> => r !== null);

      if (mapped.length === 0) {
        router.replace("/checkout");
        return;
      }

      setTotal(mapped.reduce((sum, r) => sum + r.bike.price * r.amount, 0));
      setTotalAmount(mapped.reduce((sum, r) => sum + r.amount, 0));
    });
  }, [router, isPaid]);

  if (total === null && !isPaid) return null;

  return (
    <div className="flex min-h-full items-center justify-center p-6">
      {isPaid ? (
        <OrderSuccessCard trackingNumber={trackingNumber} />
      ) : (
        <PaymentForm
          bikeName={`${totalAmount} item(s)`}
          price={total ?? 0}
          onPaid={async () => {
            const items = await fetchCartItems;
            const res = await fetch("/api/orders", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ items }),
            });

            if (!res.ok) {
              const err = await res.json().catch(() => ({}));
              alert(`Error ${res.status}: ${err.error ?? res.statusText}`);
              return;
            }

            const data = await res.json();
            setTrackingNumber(data.order.trackingNumber);
            setIsPaid(true);
          }}
        />
      )}
    </div>
  );
}