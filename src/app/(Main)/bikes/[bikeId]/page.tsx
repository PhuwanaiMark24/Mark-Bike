import { Suspense } from "react";
import { DetailedBikeClient } from "@/components/bikes/detailedBikeClient";
import { getBikeById } from "@/data/bikes";
import { notFound } from "next/navigation";
import { LoadingPage } from "@/components/action/loading";
import { BackButton } from "@/components/action/backButton";

type PageProps = {
  params: Promise<{ bikeId: string }>;
};

async function DetailedContent({ params } : PageProps){
    const { bikeId } = await params;
    const bike = getBikeById(bikeId);
    
    if(!bike){
        notFound();
    }

    return (
        <div>
            <DetailedBikeClient bike={bike}/>
        </div>
    );
}

export default function DetailedPage({ params } : PageProps){

    return (
        <Suspense fallback={<LoadingPage />}>
            <BackButton />
            <DetailedContent params={params}/>
        </Suspense>
    );
}