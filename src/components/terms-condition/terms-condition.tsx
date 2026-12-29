"use client";

import Link from "next/link";
import {
  CATEGORY_LABEL,
  CATEGORY_STYLE,
  TERMS_AND_CONDITIONS,
  TERMS_META,
} from "@/data/terms";

export default function TermsAndConditionContent() {
  const termsSections = TERMS_AND_CONDITIONS.filter(
    (section) => section.category !== "pdpa"
  );

  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-12 text-white xl:max-w-5xl">
      <div className="mb-10 border-b border-white/15 pb-6">
        <p className="text-xl font-semibold tracking-widest text-yellow-400 uppercase">
          {TERMS_META.brandName} / Legal &amp; Policies
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          Terms &amp; Conditions
        </h1>
        <p className="mt-2 text-xl text-white/65">
          Version {TERMS_META.version} · Last updated: {TERMS_META.lastUpdated}
        </p>
      </div>

      <div className="space-y-6">
        {termsSections.map((section, index) => (
          <section
            key={section.id}
            id={section.id}
            className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm xl:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-2xl font-semibold text-white">
                {index + 1}. {section.title.replace(/^\d+\.\s*/, "")}
              </h2>
              <span
                className={`rounded-full border px-4 py-1 text-xl font-medium tracking-wide uppercase ${CATEGORY_STYLE[section.category]}`}
              >
                {CATEGORY_LABEL[section.category]}
              </span>
            </div>

            <p className="mt-3 text-xl leading-relaxed text-white/80">
              {section.summary}
            </p>

            <ul className="mt-4 list-disc space-y-2 pl-6 text-xl leading-relaxed text-white/75">
              {section.items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-white/10 bg-black/25 p-6 text-xl text-white/75 xl:p-8">
        <p className="font-semibold text-white">
          Questions about these Terms?
        </p>
        <p className="mt-1">
          Contact us at{" "}
          <a
            href={`mailto:${TERMS_META.contactEmail}`}
            className="text-yellow-400 underline-offset-4 hover:underline"
          >
            {TERMS_META.contactEmail}
          </a>{" "}
          or call {TERMS_META.contactPhone}. For personal data protection, see
          our{" "}
          <Link
            href="/privacy-policy"
            className="text-sky-400 underline-offset-4 hover:underline"
          >
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}