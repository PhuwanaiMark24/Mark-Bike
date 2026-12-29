import "@/app/globals.css";
import { LoadingPage } from "@/components/action/loading";
import MainHeader from "@/components/header/main-header";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { ReactNode, Suspense } from "react";

async function AuthGuard({children} : {children : ReactNode}){
    const { userId }  = await auth();
    if(!userId) {
        redirect("/");
    }
    return <>{children}</>
}

function MainContent({ children }: {children : ReactNode}){
    return (
        <div className="flex h-screen flex-col overflow-hidden">
            <MainHeader />
            <div className="relative flex flex-1 flex-col items-center gap-4 overflow-y-auto bg-[url('/figma/bg-checkout.webp')] bg-cover bg-center bg-no-repeat">
                <main className="mx-auto w-full max-w-5xl px-4 py-6">{children}</main>
            </div>
        </div>
    );
}


export default function MainLayout({ children }: { children: ReactNode }) {
  return (
        <Suspense fallback={<LoadingPage />}>
            <AuthGuard>
                <MainContent>{children}</MainContent>
            </AuthGuard>
        </Suspense>
  );
}

