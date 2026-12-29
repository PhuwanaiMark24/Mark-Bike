"use client";

import { useState, type SyntheticEvent } from "react";
import { Info } from "lucide-react";

type PaymentFormProps = {
  bikeName?: string;
  price?: number;
  onPaid?: () => void;
};

export function PaymentForm({ bikeName, price, onPaid }: PaymentFormProps) {
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [showCvvInfo, setShowCvvInfo] = useState(false);
  const [cvv, setCvv] = useState("");

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    onPaid?.();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex min-h-[28rem] w-full max-w-md flex-col justify-between rounded-3xl bg-bw-neutral-0 px-8 py-9 shadow-2xl"
    >
      <div className="space-y-6">
        <h1 className="text-3xl font-semibold tracking-wide text-mb-accent-900 uppercase">
          PAYMENT DETAILS
        </h1>

        <div className="space-y-2">
          <label
            htmlFor="card-number"
            className="block text-2xl font-medium text-bw-neutral-600"
          >
            Card Number
          </label>
          <input
            id="card-number"
            type="text"
            inputMode="numeric"
            placeholder="0000 0000 0000 0000"
            maxLength={19}
            required
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            className="w-full rounded-full border border-bw-neutral-300 bg-bw-neutral-0 px-4 py-2 text-2xl text-bw-neutral-900 outline-none transition focus:border-mb-primary-500 focus:ring-2 focus:ring-mb-primary-500/25"
          />
        </div>

        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-7 space-y-2">
            <label
              htmlFor="expiry-date"
              className="block text-2xl font-medium text-bw-neutral-600"
            >
              Expiry Date
            </label>
            <input
              id="expiry-date"
              type="text"
              inputMode="numeric"
              placeholder="MM / YY"
              maxLength={7}
              required
              value={expiryDate}
              onChange={(e) => setExpiryDate(e.target.value)}
              className="w-full rounded-full border border-bw-neutral-300 bg-bw-neutral-0 px-4 py-2 text-2xl text-bw-neutral-900 outline-none transition focus:border-mb-primary-500 focus:ring-2 focus:ring-mb-primary-500/25"
            />
          </div>

          <div className="col-span-5 space-y-2">
            <div className="flex items-center gap-1.5">
              <label
                htmlFor="cvv"
                className="text-2xl font-medium text-bw-neutral-600"
              >
                CVV
              </label>

              <div className="relative inline-flex items-center">
                <button
                  type="button"
                  onClick={() => setShowCvvInfo((prev) => !prev)}
                  aria-label="What is CVV?"
                  aria-expanded={showCvvInfo}
                  className="inline-flex cursor-pointer items-center justify-center rounded-full text-mb-primary-500 transition hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-mb-primary-500/40"
                >
                  <Info className="h-5 w-5" aria-hidden="true" />
                </button>

                {showCvvInfo && (
                  <div
                    role="tooltip"
                    className="absolute bottom-full left-1/2 z-20 mb-4 w-64 -translate-x-1/2"
                  >
                    <div className="rounded-3xl border border-bw-neutral-200 bg-white px-5 py-4 text-sm leading-snug text-bw-neutral-900 shadow-[0_6px_20px_rgba(0,0,0,0.12)]">
                      CVV (Card Verification Value) is the short security code on a
                      payment card.
                    </div>

                    <div className="mx-auto -mt-[1px] h-0 w-0 border-x-[12px] border-t-[16px] border-x-transparent border-t-white drop-shadow-[0_3px_2px_rgba(0,0,0,0.1)]" />
                  </div>
                )}
              </div>
            </div>

            <input
              id="cvv"
              type="password"
              inputMode="numeric"
              placeholder="123"
              maxLength={4}
              required
              value={cvv}
              onChange={(e) => setCvv(e.target.value)}
              className="w-full rounded-full border border-bw-neutral-300 bg-bw-neutral-0 px-4 py-2 text-2xl text-bw-neutral-900 outline-none transition focus:border-mb-primary-500 focus:ring-2 focus:ring-mb-primary-500/25"
            />
          </div>
        </div>
      </div>

      <button
          type="submit"
          className="mt-10 w-full cursor-pointer rounded-full bg-mb-secondary-900 py-2.5 text-2xl font-semibold tracking-wider text-bw-neutral-0 uppercase transition hover:bg-mb-primary-500 active:scale-[0.99]"
      >
        PURCHASE
      </button>
    </form>
  );
}