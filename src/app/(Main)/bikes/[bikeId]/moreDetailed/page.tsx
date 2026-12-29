import { Suspense } from "react";
import MoreDetailedBike from "@/components/bikes/moreDetailedBike";
import { getBikeById } from "@/data/bikes";
import { notFound } from "next/navigation";
import { LoadingPage } from "@/components/action/loading";
import { BackButton } from "@/components/action/backButton";

type PageProps = {
  params: Promise<{ bikeId: string }>;
};

async function MoreDetailedContent({ params } : PageProps){

    const { bikeId } = await params;
    const bike = getBikeById(bikeId);

    if(!bike){
        notFound();
    }

    return (
        <div>
            <MoreDetailedBike bike={bike}/>
        </div>
    );
}

export default function MoreDetailedPage({ params } : PageProps){
    return (
        <Suspense fallback={<LoadingPage />}>
            <BackButton />
            <MoreDetailedContent params={params} />
        </Suspense>
    );
}