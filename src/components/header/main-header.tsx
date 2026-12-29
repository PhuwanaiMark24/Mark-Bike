"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { ShoppingCartPlus, type LucideIcon } from "lucide-react";
import { Show, UserButton } from "@clerk/nextjs";
import { Package } from "lucide-react";
import { MyOrdersPanel } from "@/components/clerk/MyOrdersPanel";
import NavLink from "@/components/header/nav-link";
import "@/app/globals.css";

type NavItem = {
  href: string;
  label: string;
  icon?: LucideIcon;
};

const NAV_ITEMS: NavItem[] = [
  { href: "/eco-impact-counter", label: "Eco Impact Counter" },
  { href: "/bikes", label: "Bikes" },
  { href: "/circular-program", label: "Circular Program" },
  { href: "/checkout", label: "Checkout", icon: ShoppingCartPlus },
] as const;

export default function MainHeader() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-60 border-b bg-background/95 backdrop-blur bg-primary text-primary-foreground hover:bg-primary/90">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4">
        <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-20">
          <Link
            href="/mark-bike"
            className="group relative inline-flex h-20 items-center justify-start justify-self-start"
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

          <nav
            aria-label="Main navigation"
            className="flex items-center gap-10 justify-self-center"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink key={item.href} href={item.href}>
                  {Icon ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Icon className="h-10 w-10" aria-hidden="true" />
                      <span className="sr-only">{item.label}</span>
                    </span>
                  ) : (
                    item.label
                  )}
                </NavLink>
              );
            })}
          </nav>

          <Suspense
            fallback={
              <div className="h-14 w-14 rounded-full bg-muted justify-self-end" />
            }
          >
            <div className="flex items-center gap-2 justify-self-end">
              {mounted ? (
                <Show when="signed-in">
                  <UserButton
                    appearance={{
                      variables: {
                        fontSize: "1.5rem",
                      },
                    }}
                    userProfileProps={{
                      appearance: {
                        variables: {
                          fontSize: "1.5rem",
                        },
                      },
                    }}
                  >
                    <UserButton.UserProfilePage
                      label="My Orders"
                      url="orders"
                      labelIcon={<Package className="h-4 w-4" />}
                    >
                      <MyOrdersPanel />
                    </UserButton.UserProfilePage>
                  </UserButton>
                </Show>
              ) : (
                <div className="h-14 w-14 rounded-full bg-muted" />
              )}
            </div>
          </Suspense>
        </div>
      </div>
    </header>
  );
}