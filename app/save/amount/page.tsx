"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { formatNaira } from "@/lib/money";
import { toNumber, useGuard, useSave } from "../SaveContext";
import { ErrorText, MoneyInput, Row, StepHeader, focusField, h1, primary, sub } from "../ui";

const toggle = (on: boolean) =>
  `rounded-lg border py-2.5 text-sm font-semibold ${
    on ? "border-brand bg-brand-light text-brand" : "border-line bg-white"
  }`;

export default function AmountPage() {
  const router = useRouter();
  const s = useSave();
  const ok = useGuard("income");
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(false);
  if (!ok) return null;

  function applySuggested() {
    s.update({ amount: String(s.suggested / 100) });
    setEditing(false);
    setError("");
  }

  function enterAnother() {
    setEditing(true);
    setTimeout(() => focusField("amount"), 0);
  }

  function next() {
    if (!(toNumber(s.amount) > 0)) {
      setError("Enter an amount above ₦0 to continue.");
      return focusField("amount");
    }
    if (s.amountKobo > s.remaining) {
      setError(
        `Your savings amount can’t be more than your estimated remaining balance of ${formatNaira(s.remaining)}.`
      );
      return focusField("amount");
    }
    router.push("/save/goal");
  }

  const amountKobo = s.amountKobo || 0;

  return (
    <section>
      <StepHeader step={3} back="/save/recommendation" />
      <h1 className={h1}>How much would you like to save?</h1>
      <p className={sub}>
        Choose an amount that works for you. You can adjust it to suit your needs.
      </p>

      <label htmlFor="amount" className="mt-6 block text-[11px] font-semibold tracking-wide text-muted">
        SAVINGS AMOUNT
      </label>
      <MoneyInput id="amount" value={s.amount} onChange={(v) => s.update({ amount: v })} readOnly={!editing} big />
      <ErrorText message={error} />

      <div className="mt-3 grid grid-cols-2 gap-3">
        <button type="button" onClick={applySuggested} className={toggle(!editing)}>
          Use suggested
        </button>
        <button type="button" onClick={enterAnother} className={toggle(editing)}>
          Enter another
        </button>
      </div>

      <div className="mt-4 rounded-2xl border border-line bg-white px-4">
        <Row k="Estimated remaining" v={formatNaira(s.remaining)} />
        <Row k="Amount to save" v={formatNaira(amountKobo)} />
        <Row k="Left after saving" v={formatNaira(Math.max(0, s.remaining - amountKobo))} />
      </div>

      <button onClick={next} className={primary}>
        Continue
      </button>
      <p className="mt-3 text-center text-xs text-muted">
        Your savings amount cannot exceed your estimated remaining balance.
      </p>
    </section>
  );
}