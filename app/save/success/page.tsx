"use client";

import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { formatNaira } from "@/lib/money";
import { useGuard, useSave } from "../SaveContext";
import { Row, h1, primary, sub } from "../ui";

// [left %, top %, colour, shape, rotation]
const PIECES: [number, number, string, "dot" | "dash", number][] = [
  [8, 8, "#D9A441", "dash", 35],
  [20, 14, "#16834A", "dot", 0],
  [34, 6, "#8BB5A8", "dash", -20],
  [47, 11, "#D9A441", "dot", 0],
  [62, 5, "#16834A", "dash", 60],
  [76, 12, "#D9A441", "dash", -40],
  [90, 7, "#8BB5A8", "dot", 0],
  [14, 28, "#D9A441", "dot", 0],
  [4, 38, "#16834A", "dash", 20],
  [88, 27, "#16834A", "dot", 0],
  [95, 40, "#D9A441", "dash", -30],
  [10, 52, "#8BB5A8", "dash", 50],
  [92, 55, "#D9A441", "dot", 0],
  [6, 66, "#16834A", "dot", 0],
  [85, 68, "#8BB5A8", "dash", 25],
  [16, 78, "#D9A441", "dash", -55],
  [30, 88, "#16834A", "dot", 0],
  [52, 85, "#D9A441", "dot", 0],
  [70, 90, "#8BB5A8", "dash", 40],
  [90, 82, "#16834A", "dash", -15],
  [24, 44, "#8BB5A8", "dot", 0],
  [78, 40, "#D9A441", "dot", 0],
];

function Confetti() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="relative mx-auto h-full max-w-[480px]">
        {PIECES.map(([x, y, color, shape, rot], i) => (
          <span
            key={i}
            className="confetti-piece absolute"
            style={
              {
                left: `${x}%`,
                top: `${y}%`,
                width: shape === "dot" ? 7 : 4,
                height: shape === "dot" ? 7 : 13,
                borderRadius: shape === "dot" ? "50%" : 2,
                background: color,
                transform: `rotate(${rot}deg)`,
                animationDelay: `${i * 35}ms`,
                "--r": `${rot}deg`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}

export default function SuccessPage() {
  const router = useRouter();
  const s = useSave();
  const ok = useGuard("goal");
  if (!ok) return null;

  return (
    <section className="pt-10 text-center">
      <Confetti />
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-light">
        <Check size={30} strokeWidth={2.5} className="text-brand" aria-hidden="true" />
      </div>
      <h1 className={`${h1} mt-5`}>You’re off to a great start!</h1>
      <p className={sub}>Your demo savings action has been recorded.</p>

      <div className="mt-6 rounded-2xl border border-line bg-white px-4 pt-4 text-left">
        <p className="text-[28px] font-bold leading-tight text-brand">
          {formatNaira(s.amountKobo)}
        </p>
        <div className="mt-2">
          <Row k="Goal" v={s.goal} />
          <Row k="Demo wallet balance" v={formatNaira(s.balance)} />
        </div>
      </div>

      <button onClick={() => router.push("/home")} className={primary}>
        View Demo Wallet
      </button>
      <p className="mt-4 text-xs text-muted">Demo wallet only. No real money transfers.</p>
    </section>
  );
}