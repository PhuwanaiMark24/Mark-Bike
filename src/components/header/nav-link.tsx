'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import "@/app/globals.css";

type NavLinkProps = {
    href: string;
    children: ReactNode;
    className?: string;
    exact?: boolean;
}

export default function NavLink({href, children, className, exact = false} : NavLinkProps){
    const path = usePathname();
    const normalizedHref = href === "/" ? "/" : href.replace(/\/+$/, "");
    const normalizedPath = path === "/" ? "/" : path.replace(/\/+$/, "");

    const isActive = exact
    ? normalizedPath === normalizedHref
    : normalizedHref === "/"
        ? normalizedPath === "/"
        : normalizedPath === normalizedHref ||
        normalizedPath.startsWith(`${normalizedHref}/`);

    return (
        <Link 
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
            "rounded-md px-3.5 py-1.5 text-2xl font-medium whitespace-nowrap transition-colors",
            isActive
                ? "bg-bw-neutral-0 text-mb-primary-900 font-semibold shadow-sm"
                : "text-bw-neutral-0/90 hover:bg-bw-neutral-0/15 hover:text-bw-neutral-0",
            className
            )}
        >
            {children}
        </Link>
    );
}

