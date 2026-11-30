"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CircleCheck, CirclePlus, Shield, Target, CircleUser } from "lucide-react";
import { getSession, type User } from "@/lib/auth";
import { formatNaira } from "@/lib/money";
import { getDeposits, getGoals, type Deposit, type Goal } from "@/lib/savings";

function dayLabel(iso: string) {
  const d = new Date(iso);
  if (d.toDateString() === new Date().toDateString()) return "Today";
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export default function HomePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [deposits, setDeposits] = useState<Deposit[]>([]);

  useEffect(() => {
    const session = getSession();
    if (!session) {
      router.replace("/login");
      return;
    }
    setUser(session.user);
    setGoals(getGoals());
    setDeposits(getDeposits());
  }, [router]);

  if (!user) {
    return (
      <main className="mx-auto min-h-screen max-w-[480px] px-6 py-10 text-sm text-muted">
        Loading…
      </main>
    );
  }

  const featured = goals.find((g) => g.name === deposits[0]?.goal) ?? goals[0];
  const pct =
    featured && featured.targetKobo > 0
      ? Math.min(100, Math.round((featured.savedKobo / featured.targetKobo) * 100))
      : 0;
  const total = deposits.reduce((sum, d) => sum + d.amountKobo, 0);

  return (
    <main className="relative mx-auto max-w-[480px] overflow-hidden bg-[#fdfdf6] px-6 pb-0 pt-6">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px]">
        <Image
          src="/images/home-pattern-v2.webp"
          alt=""
          fill
          priority
          sizes="480px"
          className="object-cover object-right-top mix-blend-multiply"
        />
      </div>

      <div className="relative">
        <div className="flex items-center justify-between">
          <Image
            src="/images/logo-mark.webp"
            alt="SaveWise"
            width={600}
            height={184}
            priority
            className="h-auto w-[120px]"
          />
          <Link
            href="/profile"
            aria-label="Profile"
            className="flex h-9 w-9 items-center justify-center rounded-full"
          >
            <CircleUser size={26} aria-hidden="true" />
          </Link>
        </div>

        <h1 className="mt-5 text-[22px] font-bold leading-tight">
          Hello, {user.profile.firstName} 👋
        </h1>
        <p className="text-[13px] text-muted">
          {deposits.length
            ? "Here’s how your savings are growing"
            : "Let’s make your savings goals happen"}
        </p>

        <section className="mt-5 rounded-2xl bg-brand p-5 text-white">
          <p className="text-[10px] font-semibold tracking-wide opacity-80">TOTAL DEMO SAVINGS</p>
          <p className="mt-1 text-[28px] font-bold leading-tight">{formatNaira(total)}</p>
          <p className="text-xs opacity-80">Your simulated savings balance</p>
          {featured && (
            <div className="mt-4 border-t border-white/20 pt-3">
              <div className="flex justify-between text-xs font-semibold">
                <span>{featured.name}</span>
                <span>{pct}% complete</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-white/25">
                <div className="h-full rounded-full bg-gold" style={{ width: `${pct}%` }} />
              </div>
              <p className="mt-2 text-[11px] opacity-80">
                {formatNaira(featured.savedKobo)} saved of {formatNaira(featured.targetKobo)}
              </p>
            </div>
          )}
        </section>

        <div className="-mx-6 mt-5 rounded-t-3xl border-t border-line bg-surface px-6 pb-8 pt-5">
          <h2 className="text-sm font-semibold">Your Savings Goals</h2>
          {goals.length === 0 ? (
            <div className="mt-2 flex items-center gap-4 rounded-2xl border border-line bg-white p-4">
              <Target size={32} className="shrink-0 text-ink" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold">No savings goal yet</p>
                <p className="text-xs text-muted">
                  Your savings goals will appear here once you create one.
                </p>
              </div>
            </div>
          ) : (
            goals.map((g) => (
              <div key={g.name} className="mt-2 rounded-2xl border border-line bg-white p-4">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <Shield size={16} aria-hidden="true" /> {g.name}
                  </span>
                  <span className="rounded-full bg-brand-light px-2.5 py-0.5 text-[11px] font-semibold text-success">
                    {g.savedKobo >= g.targetKobo ? "Reached" : "Active"}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted">Target: {formatNaira(g.targetKobo)}</p>
              </div>
            ))
          )}

          <Link
            href="/save"
            className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-brand py-3.5 font-semibold text-white"
          >
            <CirclePlus size={18} aria-hidden="true" /> Save Now
          </Link>

          <h2 className="mt-6 text-sm font-semibold">Recent Activity</h2>
          {deposits.length === 0 ? (
            <div className="mt-2 rounded-2xl border border-line bg-white p-5 text-center">
              <p className="text-sm font-semibold">No savings activity yet</p>
              <p className="mt-1 text-xs text-muted">
                Your savings activity will appear here once you make a deposit.
              </p>
            </div>
          ) : (
            <div className="mt-2 rounded-2xl border border-line bg-white px-4">
              {deposits.slice(0, 5).map((d) => (
                <div
                  key={d.id}
                  className="flex items-center gap-3 border-b border-line py-3 last:border-0"
                >
                  <CircleCheck size={20} className="shrink-0 text-success" aria-hidden="true" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold">Savings Recorded</p>
                    <p className="text-xs text-muted">
                      {dayLabel(d.date)} · {d.goal}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-success">+ {formatNaira(d.amountKobo)}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}