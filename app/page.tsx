"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { getSession } from "@/lib/auth";

export default function Splash() {
  const router = useRouter();

  useEffect(() => {
    const t = setTimeout(() => {
      router.replace(getSession() ? "/home" : "/welcome");
    }, 1600);
    return () => clearTimeout(t);
  }, [router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-light px-10">
      <Image
        src="/images/logo-full.webp"
        alt="SaveWise: small steps, smarter savings"
        width={900}
        height={426}
        priority
        className="h-auto w-full max-w-[280px]"
      />
    </main>
  );
}