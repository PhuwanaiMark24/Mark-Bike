import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function AllMenuFeatures(){
    return (
        <>
            <div className="relative z-20  grid w-full grid-cols-3 gap-6 my-10 ">
                <div className="flex flex-col overflow-hidden rounded-2xl overflow-hidden shadow-lg">
                    <img
                    src="/figma/eco-impact-counter.jpg"
                    alt="Eco Impact Counter"
                    className="h-64 w-full object-cover"
                    />
                    <Link
                    href="/eco-impact-counter"
                    className={cn(
                        buttonVariants({ variant: "default" }),
                        "h-auto w-full rounded-none bg-mb-accent-900 py-5 text-2xl text-bw-neutral-900 hover:bg-mb-accent-600"
                    )}
                    >
                    Eco Impact Counter
                    </Link>
                </div>

                <div className="flex flex-col overflow-hidden rounded-2xl overflow-hidden shadow-lg">
                    <img
                    src="/figma/bikes.jpg"
                    alt="Featured Products"
                    className="h-64 w-full object-cover"
                    />
                    <Link
                    href="/bikes"
                    className={cn(
                        buttonVariants({ variant: "default" }),
                        "h-auto w-full rounded-none bg-mb-accent-900 py-5 text-2xl text-bw-neutral-900 hover:bg-mb-accent-600"
                    )}
                    >
                    Featured Products
                    </Link>
                </div>

                <div className="flex flex-col overflow-hidden rounded-2xl overflow-hidden shadow-lg">
                    <img
                    src="/figma/circular-program.jpg"
                    alt="Circular Program"
                    className="h-64 w-full object-cover"
                    />
                    <Link
                    href="/circular-program"
                    className={cn(
                        buttonVariants({ variant: "default" }),
                        "h-auto w-full rounded-none bg-mb-accent-900 py-5 text-2xl text-bw-neutral-900 hover:bg-mb-accent-600"
                    )}
                    >
                    Circular Program
                    </Link>
                </div>
            </div>
        </>
    );
}