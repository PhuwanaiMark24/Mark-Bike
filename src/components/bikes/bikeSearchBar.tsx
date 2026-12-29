"use client"

import { Search, X } from "lucide-react"

type BikeSearchBarProps = {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
};

export function BikeSearchBar({
    value,
    onChange,
    placeholder = "Search...",
    className="",
} : BikeSearchBarProps){
    return (
        <div className={`relative w-full max-w-md ${className}`}>
            <Search aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-neutral-500"
            />
            <input type="text" value={value} onChange={(e) => onChange(e.target.value)} 
                placeholder={placeholder} aria-label="Search Bicycle"
                className="w-full rounded-xl border-2 border-black bg-white py-2.5 pr-9 pl-10 text-2xl text-black outline-none transition focus:border-mb-primary-900"
            />
            {value && (
                <button type="button" onClick={() => onChange("")} aria-label="clear search history"
                    className="absolute top-1/2 right-3 -translate-y-1/2 rounded-sm p-0.5 text-neutral-500 transition hover:text-black"
                >
                    <X className="h-4 w-4" />
                </button>
            )}
        </div>
    );
}


