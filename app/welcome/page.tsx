import Image from "next/image";
import Link from "next/link";

export default function WelcomePage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[480px] flex-col px-6 pt-8">
      <Image
        src="/images/logo-wordmark.webp"
        alt="SaveWise"
        width={500}
        height={109}
        priority
        className="mx-auto h-auto w-[130px]"
      />
      <h1 className="mt-5 text-center text-[24px] font-bold leading-tight">
        Make saving feel achievable.
      </h1>
      <p className="mx-auto mt-2 max-w-[320px] text-center text-[13px] text-muted">
        Understand what may be left after your expenses, choose an amount to
        save and track your progress.
      </p>

      <div className="relative -mx-6 mt-3 min-h-[300px] flex-1 overflow-hidden">
        <div className="absolute inset-y-0 right-[-31%] w-[61%]">
          <Image
            src="/images/welcome-vine.webp"
            alt=""
            fill
            sizes="260px"
            className="object-contain object-bottom"
          />
        </div>
        <div className="absolute inset-y-0 -left-[4%] w-[102%]">
          <Image
            src="/images/welcome-woman.webp"
            alt="A smiling woman looking at her phone"
            fill
            priority
            sizes="420px"
            className="object-contain object-bottom"
          />
        </div>
      </div>

      <div className="relative z-10 -mt-14 pb-5">
        <Link
          href="/signup"
          className="block rounded-xl bg-brand py-3.5 text-center font-semibold text-white"
        >
          Get Started
        </Link>
        <Link
          href="/login"
          className="mt-3 block rounded-xl border border-brand bg-white py-3.5 text-center font-semibold text-brand"
        >
          I already have an account
        </Link>
        <p className="mt-3 text-center text-xs text-muted">
          Demo wallet only. No real money transfers.
        </p>
      </div>
    </main>
  );
}