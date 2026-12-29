"use client"

import Link from "next/link";
import { useMemo, useState } from "react"
import { BikeSearchBar } from "@/components/bikes/bikeSearchBar";
import { featuredBikes } from "../../data/bikes";

export default function FeaturedProductsGrid(){
    
    const [query, setQuery] = useState("");

    const filteredBikes = useMemo(() => {
        const keyword = query.trim().toLowerCase();
        if(!keyword) return featuredBikes;
        return featuredBikes.filter((bike) => 
            bike.name.toLowerCase().includes(keyword)
        );
    }, [query]);
    
    return (
        <div className="space-y-6">
            <div className="flex justify-end">
                <BikeSearchBar value={query} onChange={setQuery} />
            </div>

            {filteredBikes.length === 0 ? (
                <p className="border border-dashed border-white  p-8 text-center text-5xl text-white">
                Not Found Name &ldquo;{query}&rdquo;
                </p>
            ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {filteredBikes.map((bike) => (
                        <div
                        key={bike.name}
                        className="group relative aspect-[16/10] overflow-hidden rounded-2xl border-4 border-black bg-white"
                        >
                        <img
                            src={bike.image}
                            alt={bike.name}
                            className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                        />

                            <Link key={bike.id} href={`/bikes/${bike.id}`}>
                                <span className="absolute right-4 bottom-4 rounded-sm bg-mb-accent-900 px-3 py-1 text-xl font-semibold text-black shadow-sm">
                                    {bike.name}
                                </span>
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );

}

