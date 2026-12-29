
import { SignInButton, SignUpButton } from '@clerk/nextjs'
import { Button } from "@/components/ui/button";
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { ReactNode, Suspense } from 'react';
import type { IconType } from "react-icons";
import { FaGithub, FaFacebookF, FaEnvelope, FaInstagram } from "react-icons/fa6";

async function AuthGuard({children} : {children: ReactNode}){
  const { userId } = await auth();
  if (userId) {
    redirect("/mark-bike");
  }
  return <>{children}</>
}

type CONTACT_LINKS_TYPE = {
  name: string;
  label: string;
  href: string;
  icon: IconType;
  hoverBg: string;
};


const CONTACT_LINKS = [
  {
    name: "Email",
    label: "phuwanaimark.work@gmail.com",
    href: "mailto:phuwanaimark.work@gmail.com",
    icon: FaEnvelope,
    hoverBg: "hover:bg-mb-accent-900 hover:border-mb-accent-900 hover:shadow-mb-accent-900/40",
  },
  {
    name: "Github",
    label: "PhuwanaiMark24",
    href: "https://github.com/PhuwanaiMark24",
    icon: FaGithub,
    hoverBg: "hover:bg-bw-neutral-900 hover:border-bw-neutral-0/40 hover:shadow-black/40",
  },
  {
    name: "Facebook",
    label: "มาร์ค ภูวนัย",
    href: "https://facebook.com/your-page",
    icon: FaFacebookF,
    hoverBg: "hover:bg-[#1877F2] hover:border-[#1877F2] hover:shadow-[#1877F2]/40",
  }, 
  {
    name: "Instragram",
    label: "mar.kp15uwanai",
    href: "https://instragram.com/your-page",
    icon: FaInstagram,
    hoverBg: "hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:border-transparent hover:shadow-[#dc2743]/40",
  }
] satisfies CONTACT_LINKS_TYPE[];

function LandingContent() {
  return (
    <>
      <div className="relative flex min-h-screen flex-col items-center justify-center gap-4 bg-[url('/figma/bg-main.webp')] bg-cover bg-center bg-no-repeat">
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 flex flex-col items-center gap-4 rounded-2xl border border-bw-neutral-0/20 bg-mb-primary-900/75 px-20 py-20 text-center shadow-2xl backdrop-blur-md">
            <div className="group relative flex h-24 w-auto items-center justify-center">
            <img
              src="/figma/logo1.svg"
              alt="MarkBikeLogo"
              className="h-full w-auto object-contain transition-opacity duration-200 group-hover:opacity-0"
            />
            <img
              src="/figma/logo2.svg"
              alt="MarkBikeLogoHover"
              aria-hidden="true"
              className="absolute inset-0 m-auto h-full w-auto object-contain opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            />
          </div>

            <p className="py-2 text-3xl text-mb-secondary-0">Please Login</p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-6">
              <SignInButton>
                <Button className="h-14 rounded-xl bg-bw-neutral-0 px-12 text-xl font-semibold text-mb-primary-900 hover:bg-mb-secondary-0">
                  Sign In
                </Button>
              </SignInButton>
              <SignUpButton>
                <Button className="h-14 rounded-xl bg-mb-accent-900 px-12 text-xl font-semibold text-bw-neutral-0 hover:bg-mb-accent-600">
                  Sign Up
                </Button>
              </SignUpButton>
            </div>

            
            <p className="pt-10 pb-5 text-3xl text-mb-secondary-0">Contact</p>
            <div className="mx-auto mt-4 flex w-full max-w-4xl flex-wrap items-center justify-center gap-10">
                {CONTACT_LINKS.map(({ name,  label, href, icon: Icon, hoverBg}) => (
                  <a key={name} href={href} target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  aria-label={name}
                  className={`group relative flex h-12 w-12 items-center justify-center rounded-full border border-bw-neutral-0/20 bg-bw-neutral-0/10 text-bw-neutral-0 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${hoverBg}`}
                  >
                  <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                  <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-bw-neutral-900/90 px-2.5 py-1 text-xs font-medium text-bw-neutral-0 opacity-0 shadow-lg transition-all duration-200 group-hover:-top-11 group-hover:opacity-100">
                    {label}
                  </span>
                  </a>
                ))}
            </div>
          </div>  
      </div>
    </>
  );
}

export default function Home(){
  return (
    <Suspense fallback={<LandingContent/>}>
      <AuthGuard>
        <LandingContent/>
      </AuthGuard>
    </Suspense>
  );
}

