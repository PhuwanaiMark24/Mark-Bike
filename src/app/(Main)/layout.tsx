import "@/app/globals.css";
import { LoadingPage } from "@/components/action/loading";
import MainFooter from "@/components/footer/main-footer";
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
        <>
            <MainHeader/>
            <div className="relative flex min-h-screen flex-col items-center gap-4 bg-[url('/figma/bg-main.webp')] bg-cover bg-center bg-no-repeat">
                <main className="mx-auto w-full max-w-6xl px-4 py-6">{children}</main>
            </div>
            <MainFooter/>
        </>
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

