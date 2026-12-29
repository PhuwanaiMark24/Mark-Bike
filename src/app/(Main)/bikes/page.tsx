import { BackButton } from "@/components/action/backButton";
import FeaturedProductsGrid from "@/components/bikes/featuredProducts";

export default function featuresProductPage(){
    return (
        <>
            <BackButton />
            
            <div className="flex flex-col gap-6 justify-center">
                <h1
                    className="mt-5 text-center text-5xl font-bold tracking-tight text-bw-neutral-0 sm:text-7xl md:text-8xl"
                    style={{
                    textShadow:
                        "0 0 8px rgba(57, 244, 20, 0.75), 0 0 22px rgba(63, 184, 20, 0.85), 0 0 48px rgba(81, 131, 76, 0.65)",
                    WebkitTextStroke: "1px rgba(4, 232, 31, 0.45)",
                    }}
                >
                    Featured Products
                </h1>
                <FeaturedProductsGrid />
            </div>
        </>
    );
}