"use client";

import { useEffect, useState } from "react";
import { Check, Wallet } from "lucide-react";
import { formatNaira } from "@/lib/money";
import { getDeposits, type Deposit } from "@/lib/savings";
import { useUser } from "@/lib/useUser";
import PageBanner, { StatCard } from "../PageBanner";

export default function HistoryPage() {
  const user = useUser();
  const [deposits, setDeposits] = useState<Deposit[]>([]);

  useEffect(() => {
    setDeposits(getDeposits());
  }, []);

  if (!user) return null;
  const total = deposits.reduce((sum, d) => sum + d.amountKobo, 0);

  return (
    <main className="mx-auto max-w-[480px]">
      <PageBanner
        title="Recent Activity"
        subtitle="Keep track of your savings activity"
        image="/images/banner-plant.webp"
      >
        <StatCard label="TOTAL SAVED" value={formatNaira(total)} />
      </PageBanner>

      <div className="relative -mt-5 rounded-t-3xl bg-surface px-6 pb-8 pt-6">
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-brand bg-brand-light px-3 py-1.5 text-xs font-semibold text-brand">
          <Check size={14} aria-hidden="true" /> All deposits
        </span>

        <h2 className="mt-4 text-base font-semibold">Transaction History</h2>
        {deposits.length === 0 ? (
          <div className="mt-3 rounded-2xl border border-line bg-white p-8 text-center">
            <Wallet size={40} className="mx-auto text-ink" aria-hidden="true" />
            <p className="mt-3 font-semibold">Nothing here yet</p>
            <p className="mx-auto mt-1 max-w-[230px] text-xs text-muted">
              Your savings activity will appear here once you make your first deposit.
            </p>
          </div>
        ) : (
          <div className="mt-3 rounded-2xl border border-line bg-white px-4">
            {deposits.map((d) => (
              <div
                key={d.id}
                className="flex items-center justify-between border-b border-line py-3 last:border-0"
              >
                <div>
                  <p className="text-sm font-semibold">{d.goal}</p>
                  <p className="text-xs text-muted">
                    {new Date(d.date).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <p className="text-sm font-semibold text-success">
                  + {formatNaira(d.amountKobo)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}