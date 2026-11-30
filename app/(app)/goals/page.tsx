"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Target } from "lucide-react";
import { getGoals, type Goal } from "@/lib/savings";
import { useUser } from "@/lib/useUser";
import GoalCard from "../GoalCard";
import PageBanner, { StatCard } from "../PageBanner";

export default function GoalsPage() {
  const user = useUser();
  const [goals, setGoals] = useState<Goal[]>([]);

  useEffect(() => {
    setGoals(getGoals());
  }, []);

  if (!user) return null;
  const active = goals.filter((g) => g.savedKobo < g.targetKobo).length;

  return (
    <main className="mx-auto max-w-[480px]">
      <PageBanner
        title="My Goals"
        subtitle="Every goal brings you closer to what matters"
        image="/images/banner-plant.webp"
      >
        <StatCard label="ACTIVE GOALS" value={String(active)} />
      </PageBanner>

      <div className="relative -mt-5 rounded-t-3xl bg-surface px-6 pb-8 pt-6">
        <h2 className="text-base font-semibold">Your Savings Goals</h2>
        {goals.length === 0 ? (
          <div className="mt-3 flex min-h-[240px] flex-col items-center justify-center rounded-2xl border border-line bg-white p-8 text-center">
          <Target size={44} className="text-ink" aria-hidden="true" />
          <p className="mt-3 text-lg font-bold">Nothing here yet</p>
           <p className="mx-auto mt-1 max-w-[220px] text-xs text-muted">
          Your savings goals will appear here once you create one.
        </p>
      </div>
        ) : (
          goals.map((g) => <GoalCard key={g.name} goal={g} />)
        )}
        <Link
          href="/save"
          className="mt-5 block rounded-xl bg-brand py-3.5 text-center font-semibold text-white"
        >
          {goals.length === 0 ? "+ Create a goal" : "+ Add a goal"}
        </Link>
      </div>
    </main>
  );
}