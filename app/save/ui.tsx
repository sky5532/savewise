"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const h1 = "mt-6 text-center text-[24px] font-bold leading-tight";
export const sub = "mx-auto mt-2 max-w-[320px] text-center text-[13px] text-muted";
export const primary = "mt-6 w-full rounded-xl bg-brand py-3.5 font-semibold text-white";
export const ghost = "mt-3 w-full rounded-xl border border-brand py-3.5 font-semibold text-brand";
export const field = "rounded-[10px] border border-line bg-pale";

export const focusField = (id: string) => document.getElementById(id)?.focus();

function Wordmark() {
  return (
    <Image
      src="/images/logo-wordmark.webp"
      alt="SaveWise"
      width={500}
      height={109}
      className="h-auto w-[84px]"
    />
  );
}

export function StepHeader({ step, back }: { step: number | "final"; back: string }) {
  const pct = step === "final" ? 100 : (step / 6) * 100;
  return (
    <header>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href={back} aria-label="Back" className="-ml-1 p-1">
            <ArrowLeft size={20} />
          </Link>
          <Wordmark />
        </div>
        <span className="text-[11px] font-semibold tracking-wide text-muted">
          {step === "final" ? "FINAL STEP" : `STEP ${step} OF 6`}
        </span>
      </div>
      <div className="mt-3 h-[3px] rounded-full bg-line">
        <div className="h-full rounded-full bg-gold" style={{ width: `${pct}%` }} />
      </div>
    </header>
  );
}

export function MoneyInput({
  id,
  value,
  onChange,
  readOnly = false,
  big = false,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  readOnly?: boolean;
  big?: boolean;
}) {
  return (
    <div className={`mt-1.5 flex items-center px-3.5 focus-within:border-brand ${field}`}>
      <span className="text-muted">₦</span>
      <input
        id={id}
        inputMode="decimal"
        value={value}
        readOnly={readOnly}
        onChange={(e) => onChange(e.target.value)}
        placeholder="0.00"
        className={`w-full bg-transparent px-2 outline-none ${
          big ? "py-4 text-[22px] font-bold" : "py-3 text-sm"
        }`}
      />
    </div>
  );
}

export function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between border-b border-line py-2.5 text-sm last:border-0">
      <span className="text-muted">{k}</span>
      <span className="font-semibold">{v}</span>
    </div>
  );
}

export function ErrorText({ message }: { message: string }) {
  return message ? (
    <p role="alert" className="mt-2 text-xs text-red-600">
      {message}
    </p>
  ) : null;
}