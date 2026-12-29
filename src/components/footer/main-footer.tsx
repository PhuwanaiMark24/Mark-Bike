"use client";
import Link from "next/link";
import { useState, useRef, useId } from "react";

type NavItem = {
    href: string;
    label: string;
};

const FOOTER_ITEMS_Explore: NavItem[] = [
    { href: "/mark-bike", label: "Home" },
    { href: "/eco-impact-counter", label: "Eco Impact Counter" },
    { href: "/bikes", label: "Bikes" },
    { href: "/circular-program", label: "Circular Program" },
    { href: "/checkout", label: "Checkouts"},
] as const;

const FOOTER_ITEMS_Contact: NavItem[] = [
    { href: "mailto:phuwanaimark.work@gmail.com", label: "Email" },
    { href: "https://github.com/PhuwanaiMark24", label: "Github" },
    { href: "https://facebook.com/your-page", label: "Facebook" },
    { href: "https://instragram.com/your-page", label: "Instragram" },
] as const;

const FOOTER_ITEMS_Company: NavItem[] = [
    { href: "/terms", label: "Terms & Conditions" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/cookies", label: "Cookie management" },
] as const;


const VB_W = 2100;
const VB_H = 300;
const FONT_SIZE = 225;

export function FooterBrandMarquee() {
  const maskId = useId();
  const [isHovered, setIsHovered] = useState(false);
  const [hoverState, setHoverState] = useState<{
    index: number | null;
    x: number;
    y: number;
  }>({ index: null, x: VB_W / 2, y: VB_H / 2 });

  const handleSvgMouseMove = (
    e: React.MouseEvent<SVGSVGElement>,
    index: number
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * VB_W;
    const y = ((e.clientY - rect.top) / rect.height) * VB_H;
    setHoverState({ index, x, y });
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setHoverState((prev) => ({ ...prev, index: null }));
      }}
      className="group relative mt-16 w-full cursor-pointer overflow-hidden select-none bg-white py-6"
    >
      <div className="flex w-max animate-footer-marquee items-center gap-16 group-hover:[animation-play-state:paused]">
        {[0, 1].map((dup) => {
          const isThisActive = isHovered && hoverState.index === dup;
          const cx = isThisActive ? hoverState.x : VB_W / 2;
          const cy = isThisActive ? hoverState.y : VB_H / 2;

          return (
            <div
              key={dup}
              aria-hidden={dup === 1}
              className="flex shrink-0 items-center"
            >
              <svg
                viewBox={`0 0 ${VB_W} ${VB_H}`}
                className="h-[18vw] w-auto overflow-visible"
                aria-label="MARK BIKE"
                onMouseMove={(e) => handleSvgMouseMove(e, dup)}
              >
                <defs>
                  <mask
                    id={`${maskId}-mark-${dup}`}
                    maskUnits="userSpaceOnUse"
                    x="0"
                    y="0"
                    width={VB_W}
                    height={VB_H}
                  >
                    <rect x="0" y="0" width={VB_W} height={VB_H} fill="black" />
                    <text
                      x={VB_W / 2}
                      y={VB_H / 2 + 8}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={FONT_SIZE}
                      fontWeight="900"
                      letterSpacing="6"
                    >
                      <tspan fill="white">MARK</tspan>
                      <tspan dx="56" fill="black">
                        BIKE
                      </tspan>
                    </text>
                  </mask>

                  <mask
                    id={`${maskId}-bike-${dup}`}
                    maskUnits="userSpaceOnUse"
                    x="0"
                    y="0"
                    width={VB_W}
                    height={VB_H}
                  >
                    <rect x="0" y="0" width={VB_W} height={VB_H} fill="black" />
                    <text
                      x={VB_W / 2}
                      y={VB_H / 2 + 8}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={FONT_SIZE}
                      fontWeight="900"
                      letterSpacing="6"
                    >
                      <tspan fill="black">MARK</tspan>
                      <tspan dx="56" fill="white">
                        BIKE
                      </tspan>
                    </text>
                  </mask>
                </defs>

                <text
                  x={VB_W / 2}
                  y={VB_H / 2 + 8}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={FONT_SIZE}
                  fontWeight="900"
                  strokeWidth="5"
                  paintOrder="stroke fill"
                  letterSpacing="6"
                >
                  <tspan fill="#ffffff" stroke="rgba(234, 179, 8, 0.7)">
                    MARK
                  </tspan>
                  <tspan
                    dx="56"
                    fill="#ffffff"
                    stroke="rgba(34, 197, 94, 0.7)"
                  >
                    BIKE
                  </tspan>
                </text>

                <g mask={`url(#${maskId}-mark-${dup})`}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isThisActive ? 320 : 0}
                    fill="#facc15"
                    style={{ transition: "r 300ms ease-out" }}
                  />
                </g>

                <g mask={`url(#${maskId}-bike-${dup})`}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isThisActive ? 320 : 0}
                    fill="#22c55e"
                    style={{ transition: "r 300ms ease-out" }}
                  />
                </g>
              </svg>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function MainFooter(){
    return (
        <>
            <footer className="grid grid-cols-4 items-start justify-center mx-10 mt-50 text-3xl">
                <div className="flex flex-col"> 
                    <Link
                        href="/mark-bike"
                        className="group relative inline-flex h-30 items-center justify-start justify-self-start"
                    >
                        <img
                        src="/figma/logo1.svg"
                        alt="MarkBikeLogo"
                        className="h-full w-auto object-contain transition-opacity duration-200 group-hover:opacity-0"
                        />
                        <img
                        src="/figma/logo2.svg"
                        alt="MarkBikeLogoHover"
                        aria-hidden="true"
                        className="absolute inset-0 h-full w-auto object-contain opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                        />
                    </Link>
                </div>

                <div className="flex flex-col gap-4"> 
                    {FOOTER_ITEMS_Explore.map((item) => {
                        return (
                            <Link key={item.label} href={item.href}>
                                <p className="w-fit text-bw-neutral-500 transition-all duration-200 hover:translate-x-1 hover:text-mb-primary-900">
                                    {item.label}
                                </p>
                            </Link>
                        );
                    } )}
                </div>

                <div className="flex flex-col gap-4"> 
                    {FOOTER_ITEMS_Contact.map((item) => {
                        return (
                                <a  key={item.label} href={item.href}>
                                    <p className="w-fit text-bw-neutral-500 transition-all duration-200 hover:translate-x-1 hover:text-mb-secondary-200">
                                        {item.label}
                                    </p>
                                </a>
                        );
                    } )}
                </div>

                <div className="flex flex-col gap-4"> 
                    {FOOTER_ITEMS_Company.map((item) => {
                        return (
                                <Link key={item.label} href={item.href}>
                                    <p className="w-fit text-bw-neutral-500 transition-all duration-200 hover:translate-x-1 hover:text-mb-accent-900">
                                        {item.label}
                                    </p>
                                </Link>
                        );
                    } )}

                    <div className="mt-24 ml-auto w-full max-w-md">
                        <div className="flex items-center gap-6">
                        <span className="text-xl font-semibold">Newsletter</span>
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="w-full border-b border-bw-neutral-400 bg-transparent py-1 text-xl outline-none placeholder:text-bw-neutral-400"
                        />
                        </div>

                        <div className="mt-2 flex items-center justify-between text-lg text-bw-neutral-500">
                            <p>
                                By subscribing you agree to our{" "}
                                <Link href="/privacy" className="underline">
                                Privacy Policy
                                </Link>
                            </p>
                            <button
                                type="button"
                                className="font-medium text-bw-neutral-900 hover:opacity-70 text-xl"
                            >
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </footer>
            <FooterBrandMarquee/>
        </>
    );
}