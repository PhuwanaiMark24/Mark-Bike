"use client";

import { useState } from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Globe,
  Bike,
  TrainFront,
  TreePine,
  Wind,
  Zap,
  Map,
  Wrench,
  ChevronLeft,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";

type NewsItem = {
  eyebrow: string;
  headline: string;
  body: string;
  date: string;
  sourceName: string;
  sourceUrl: string;
  btnLabel: string;
  btnLink: string;
  imageSearchKeyword: string;
  icon: LucideIcon;
};

const newsCarousel = [
  {
    eyebrow: "Global Milestone - 2026",
    headline: "1,100+ Riders Cycle 1.64 Million km for the Planet in GWcycles 2026",
    body: "More than 1,100 participants worldwide logged 1,644,702 km—over 41 trips around Earth—helping remove 10 metric tons of river and coastal plastic waste.",
    date: "Nov 2026",
    sourceName: "Gebrüder Weiss",
    sourceUrl: "https://www.gw-world.com/us/newsroom/gwcycles-more-than-1100-people-worldwide-cycle-16-million-kilometers-for-the-environment-and-their-health/",
    btnLabel: "Track Your Impact",
    btnLink: "/eco-impact-counter",
    imageSearchKeyword: "group cyclists green city road sunrise",
    icon: Globe,
  },
  {
    eyebrow: "Bangkok - World Bicycle Day",
    headline: "UN Thailand & Bangkok Push Active Transit and Safe Bike Links",
    body: "The 2026 World Bicycle Day symposium in Bangkok highlighted how bicycles power first- and last-mile connections to public transit and cut urban congestion.",
    date: "Jun 2026",
    sourceName: "United Nations in Thailand",
    sourceUrl: "https://thailand.un.org/en/316598-bangkok-marks-world-bicycle-day-2026-high-level-symposium-active-transit-and-sustainable",
    btnLabel: "Explore City Bikes",
    btnLink: "/bikes",
    imageSearchKeyword: "bangkok urban cycling street morning",
    icon: Bike,
  },
  {
    eyebrow: "Bangkok Transit",
    headline: "BTS Group Expands Bicycle Integration to Advance Net-Zero Goals",
    body: "BTS Group is actively promoting bike-and-rail integration across Bangkok to accelerate a low-carbon future and support Net Zero targets.",
    date: "Jun 2026",
    sourceName: "BTS Group",
    sourceUrl: "https://www.btsgroup.co.th/en/update/news-event/1134/bts-group-promotes-bicycle-integration-with-mass-transit-to-advance-bangkoks-low-carbon-future-and-support-net-zero-goals",
    btnLabel: "Shop Commuter Bikes",
    btnLink: "/bikes",
    imageSearchKeyword: "commuter bicycle train station platform",
    icon: TrainFront,
  },
  {
    eyebrow: "UN Decade - 2026",
    headline: "City Cycling Leads the UN Decade of Sustainable Transport",
    body: "Starting in 2026, global cities are expanding protected bike lanes—saving roughly 150g to 200g of CO₂ per km compared to mid-sized cars while fitting 10 bikes in one parking spot.",
    date: "Jul 2026",
    sourceName: "Polygon Bikes",
    sourceUrl: "https://www.polygonbikes.com/city-cycling-sustainable-urban-living/",
    btnLabel: "See CO₂ Savings",
    btnLink: "/eco-impact-counter",
    imageSearchKeyword: "protected bike lane city trees aerial",
    icon: TreePine,
  },
  {
    eyebrow: "Climate Research",
    headline: "Cars Emit 13× More CO₂ per Kilometer Than Bicycles",
    body: "According to the European Cyclists' Federation report, a cyclist emits about 21g of CO₂ per km compared to 271g for a car driver—making every ride a climate win.",
    date: "Ongoing Report",
    sourceName: "State of Green / ECF",
    sourceUrl: "https://stateofgreen.com/en/news/our-daily-bike-rides-benefit-the-climate-immensely/",
    btnLabel: "Calculate Your Ride",
    btnLink: "/eco-impact-counter",
    imageSearchKeyword: "cyclist riding past traffic jam city",
    icon: Wind,
  },
  {
    eyebrow: "Europe - Urban Shift",
    headline: "European Cities Replace Short Car Trips with Bikes and E-Bikes",
    body: "Travelers across Europe are shifting from car ownership to value and flexibility—combining rail transit with bikes to lower fuel, parking, and maintenance costs.",
    date: "Jul 2026",
    sourceName: "Hiboy EU",
    sourceUrl: "https://www.hiboy.eu/blogs/news/sustainable-transport-trends-in-european-cities-2026",
    btnLabel: "View All Bikes",
    btnLink: "/bikes",
    imageSearchKeyword: "european street commuters riding bicycles",
    icon: Zap,
  },
  {
    eyebrow: "North America - Infrastructure",
    headline: "Edmonton & Toronto Commit to 100 km of New Bikeways",
    body: "Edmonton is investing $100M for 100 km of high-quality bike lanes by 2026, alongside Toronto's 100 km cycling network plan—treating bikes as core city infrastructure.",
    date: "Jul 2026",
    sourceName: "Polygon Bikes",
    sourceUrl: "https://www.polygonbikes.com/city-cycling-sustainable-urban-living/",
    btnLabel: "Join Circular Program",
    btnLink: "/circular-program",
    imageSearchKeyword: "modern city bike path park skyline",
    icon: Map,
  },
  {
    eyebrow: "Circular Economy",
    headline: "Giving Used Bicycles a Second Life Reduces Waste Globally",
    body: "Recycling, repairing, and donating used bikes keeps metal out of landfills and expands clean, affordable mobility for communities worldwide.",
    date: "May 2026",
    sourceName: "Remitly",
    sourceUrl: "https://www.remitly.com/blog/lifestyle-culture/world-bicycle-day-history-and-ways-to-celebrate/",
    btnLabel: "Repair & Trade In",
    btnLink: "/circular-program",
    imageSearchKeyword: "bicycle mechanic workshop repair tools",
    icon: Wrench,
  },
] satisfies NewsItem[];

  const LineCurly = () => (
    <svg
      viewBox="0 0 600 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="my-4 h-4 w-full text-bw-neutral-0/55"
      preserveAspectRatio="none"
    >
      <path
        className="animate-draw-line"
        d="M0 9 L12 4 L24 14 L36 3 L48 13 L60 5 L72 14 L84 4 L96 13 L108 5 L120 14 L132 3 L144 13 L156 5 L168 14 L180 4 L192 13 L204 5 L216 14 L228 4 L240 13 L252 5 L264 14 L276 4 L288 13 L300 5 L312 14 L324 4 L336 13 L348 5 L360 14 L372 4 L384 13 L396 5 L408 14 L420 4 L432 13 L444 5 L456 14 L468 4 L480 13 L492 5 L504 14 L516 4 L528 13 L540 5 L552 14 L564 4 L576 13 L588 5 L600 9"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

export default function CarouselSliderBlog(){

  const [newsId, setnewsId] = useState(0);
  const currentNews = newsCarousel[newsId];
  const CurrentIcon = currentNews.icon;

  return (
        <div className="relative z-10 flex flex-col items-center gap-4 rounded-2xl border border-bw-neutral-0/20 bg-mb-primary-900/75 px-10 py-10 shadow-2xl backdrop-blur-md">
          <div className="text-bw-neutral-0">
            <div className="flex w-full items-center justify-between gap-4">
              <div className="group relative flex h-32 w-fit items-center">
                <img
                  src="/figma/logo1.svg"
                  alt="MarkBikeLogo"
                  className="h-full w-auto object-contain transition-opacity duration-200 group-hover:opacity-0"
                />
                <img
                  src="/figma/logo2.svg"
                  alt="MarkBikeLogoHover"
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-full w-auto object-contain opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />
              </div>
              <div className="flex h-16 w-16 shrink-0 items-center justify-center text-mb-secondary-0">
                <CurrentIcon className="h-16 w-16" strokeWidth={1.75} />
              </div>
            </div>
            <div className="my-5 text-bw-neutral-0">
              <h1 style={{ fontFamily: "var(--font-script), cursive" }} className="text-7xl my-5">{currentNews.eyebrow}</h1>
              <h2 style={{ fontFamily: "var(--font-script), cursive" }} className="text-4xl my-5">{currentNews.headline}</h2>
              <LineCurly key={newsId} />
              <p className="text-2xl my-5">{currentNews.body}</p>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-10 ">
              <Link
                href={currentNews.sourceUrl} target="_blank" rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "h-11 rounded-full bg-mb-accent-900 px-6 text-2xl font-semibold text-bw-neutral-0 shadow-md transition-all hover:bg-mb-accent-600"
                )}
              >
                Detailed
              </Link>

              <Link
                href={currentNews.btnLink} className={cn(buttonVariants({ variant: "outline" }),
                  "h-11 rounded-full border-2 border-bw-neutral-0 bg-transparent px-6 text-2xl font-semibold text-bw-neutral-0 transition-all hover:bg-bw-neutral-0 hover:text-mb-primary-900"
                )}
              >
                {currentNews.btnLabel}
              </Link>
            </div>

            <div className="mt-6 flex w-full items-center justify-between">
              <button
                type="button"
                onClick={() =>
                  setnewsId(
                    (prev) => (prev - 1 + newsCarousel.length) % newsCarousel.length
                  )
                }
                className="flex h-16 w-16 items-center justify-center rounded-full border border-bw-neutral-0/30 text-bw-neutral-0 transition hover:bg-bw-neutral-0/15"
                aria-label="Previous news"
              >
                <ChevronLeft className="h-6 w-6" strokeWidth={2.5}/>
              </button>

              <div className="flex items-center gap-2">
                {newsCarousel.map((item, index) => (
                  <button
                    key={item.headline}
                    type="button"
                    onClick={() => setnewsId(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    className={cn(
                      "h-2.5 rounded-full transition-all",
                      index === newsId
                        ? "w-6 bg-mb-accent-900"
                        : "w-2.5 bg-bw-neutral-0/40 hover:bg-bw-neutral-0/70"
                    )}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  setnewsId((prev) => (prev + 1) % newsCarousel.length)
                }
                className="flex h-16 w-16 items-center justify-center rounded-full border border-bw-neutral-0/30 text-bw-neutral-0 transition hover:bg-bw-neutral-0/15"
                aria-label="Next news"
              >
                <ChevronRight className="h-6 w-6" strokeWidth={2.5}/>
              </button>
            </div>

          </div>
        </div>

    );
}