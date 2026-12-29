"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { getBikeById, type BikeItem } from "../../data/bikes";
import {
  fetchCartItems,
  removeCartItem,
  upsertCartItem,
} from "@/lib/cart-client";

type CartRow = {
  bike: BikeItem;
  amount: number;
};

export default function CheckoutPage() {
  const [rows, setRows] = useState<CartRow[]>([]);
  const [checked, setChecked] = useState(false);

  const loadCart = useCallback(async () => {
    const items = await fetchCartItems();
    const mapped = items
      .map((item) => {
        const bike = getBikeById(item.bikeId);
        return bike ? { bike, amount: item.amount } : null;
      })
      .filter((r): r is CartRow => r !== null);
    setRows(mapped);
  }, []);

  useEffect(() => {
    loadCart().finally(() => setChecked(true));
  }, [loadCart]);

  if (!checked) return null;

  if (rows.length === 0) {
    return (
      <div className="flex min-h-full items-center justify-center p-6">
        <div className="w-full max-w-md rounded-3xl bg-bw-neutral-0 px-8 py-10 text-center shadow-2xl">
          <p className="text-3xl font-semibold text-bw-neutral-900">
            No items in your order yet
          </p>
          <Link
            href="/bikes"
            className="mt-5 inline-block rounded-full bg-mb-secondary-900 px-6 py-2.5 text-xl font-semibold text-bw-neutral-0 transition hover:bg-mb-primary-500"
          >
            Browse Bikes
          </Link>
        </div>
      </div>
    );
  }

  const total = rows.reduce((sum, r) => sum + r.bike.price * r.amount, 0);

  return (
    <div className="flex min-h-full items-center justify-center p-6">
      <div className="w-full max-w-3xl rounded-3xl bg-bw-neutral-0 p-8 shadow-2xl">
        <h1 className="text-3xl font-bold text-bw-neutral-900">
          Order Summary
        </h1>

        <div className="mt-6 space-y-4">
          {rows.map(({ bike, amount }) => (
            <div
              key={bike.id}
              className="grid grid-cols-[1fr_auto_5.5rem] items-center gap-4 border-b border-bw-neutral-50 pb-4"
            >
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-widest text-mb-primary-900 uppercase">
                  {bike.id}
                </p>
                <p className="truncate text-lg font-bold text-bw-neutral-900">
                  {bike.name}
                </p>
                <p className="text-sm text-bw-neutral-600">
                  ${bike.price.toLocaleString()} each
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={async () => {
                    if (amount - 1 <= 0) {
                      await removeCartItem(bike.id);
                    } else {
                      await upsertCartItem(bike.id, amount - 1);
                    }
                    await loadCart();
                  }}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-bw-neutral-300 text-lg font-bold hover:bg-bw-neutral-50"
                >
                  −
                </button>
                <span className="w-6 text-center text-base font-semibold tabular-nums">
                  {amount}
                </span>
                <button
                  type="button"
                  onClick={async () => {
                    await upsertCartItem(bike.id, amount + 1);
                    await loadCart();
                  }}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-bw-neutral-300 text-lg font-bold hover:bg-bw-neutral-50"
                >
                  +
                </button>
              </div>

              <div className="text-right">
                <p className="text-lg font-bold text-mb-accent-900 tabular-nums">
                  ${(bike.price * amount).toLocaleString()}
                </p>
                <button
                  type="button"
                  onClick={async () => {
                    await removeCartItem(bike.id);
                    await loadCart();
                  }}
                  className="mt-1 cursor-pointer text-xs text-red-500 hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between text-3xl font-bold text-mb-accent-900">
          <span>Total</span>
          <span>${total.toLocaleString()}</span>
        </div>

        <div className="mt-8 flex flex-col gap-3">
          <Link
            href="/checkout/payment"
            className="w-full rounded-full bg-mb-secondary-900 py-3 text-center text-xl font-semibold tracking-wider text-bw-neutral-0 uppercase transition hover:bg-mb-primary-500"
          >
            Proceed to Payment
          </Link>
          <button
            type="button"
            onClick={async () => {
              await removeCartItem();
              setRows([]);
            }}
            className="w-full cursor-pointer rounded-full border border-bw-neutral-300 py-2.5 text-xl font-medium text-bw-neutral-600 transition hover:bg-bw-neutral-50"
          >
            Clear Order
          </button>
        </div>
      </div>
    </div>
  );
}