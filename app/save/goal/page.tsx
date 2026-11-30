"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { GraduationCap, House, Shield, ShoppingBag, type LucideIcon } from "lucide-react";
import { useGuard, useSave } from "../SaveContext";
import { ErrorText, StepHeader, field, focusField, h1, sub } from "../ui";

const GOALS: { name: string; Icon: LucideIcon }[] = [
  { name: "Emergency Fund", Icon: Shield },
  { name: "Rent", Icon: House },
  { name: "Education", Icon: GraduationCap },
  { name: "A big purchase", Icon: ShoppingBag },
];

export default function GoalPage() {
  const router = useRouter();
  const s = useSave();
  const ok = useGuard("amount");
  const [error, setError] = useState("");
  if (!ok) return null;

  function next() {
    if (!s.goal) {
      setError("Choose a goal or create your own.");
      return focusField("custom");
    }
    router.push("/save/review");
  }

  return (
    <section>
      <StepHeader step={4} back="/save/amount" />
      <h1 className={h1}>What are you saving for?</h1>
      <p className={sub}>Give your savings a purpose. Choose a goal or add your own.</p>

      <div className="mt-5">
        {GOALS.map(({ name, Icon }) => {
          const on = s.picked === name && !s.custom.trim();
          return (
            <button
              key={name}
              type="button"
              aria-pressed={on}
              onClick={() => s.update({ picked: name, custom: "" })}
              className={`mt-2 flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium ${
                on ? "border-brand bg-brand-light" : "border-line bg-white"
              }`}
            >
              <Icon size={18} className="text-brand" aria-hidden="true" />
              <span className="flex-1">{name}</span>
              <span
                className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                  on ? "border-brand" : "border-muted"
                }`}
              >
                {on && <span className="h-2 w-2 rounded-full bg-brand" />}
              </span>
            </button>
          );
        })}
      </div>

      <label htmlFor="custom" className="mt-5 block text-xs font-semibold">
        Or create a custom goal
      </label>
      <input
        id="custom"
        value={s.custom}
        onChange={(e) => s.update({ custom: e.target.value })}
        maxLength={40}
        placeholder="e.g. New laptop"
        className={`mt-1.5 w-full px-3.5 py-3 text-sm outline-none focus:border-brand ${field}`}
      />
      <p className="mt-1 text-xs text-muted">Optional</p>
      <ErrorText message={error} />

      <button
        onClick={next}
        className={`mt-6 w-full rounded-xl py-3.5 font-semibold ${
          s.goal ? "bg-brand text-white" : "border border-brand bg-white text-brand"
        }`}
      >
        Continue
      </button>
    </section>
  );
}