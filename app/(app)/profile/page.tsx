"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Bell,
  ChevronRight,
  CircleUser,
  Power,
  ShieldCheck,
  Smartphone,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { clearSession } from "@/lib/auth";
import { useUser } from "@/lib/useUser";
import PageBanner from "../PageBanner";

type Item = { label: string; Icon: LucideIcon };

function Group({
  title,
  items,
  onPick,
}: {
  title: string;
  items: Item[];
  onPick: (label: string) => void;
}) {
  return (
    <>
      <h2 className="mt-6 text-sm font-semibold">{title}</h2>
      <div className="mt-2 rounded-2xl border border-line bg-white px-4">
        {items.map(({ label, Icon }) => (
          <button
            key={label}
            type="button"
            onClick={() => onPick(label)}
            className="flex w-full items-center gap-3 border-b border-line py-3.5 text-left text-sm last:border-0"
          >
            <Icon size={18} className="text-ink" aria-hidden="true" />
            <span className="flex-1">{label}</span>
            <ChevronRight size={16} className="text-muted" aria-hidden="true" />
          </button>
        ))}
      </div>
    </>
  );
}

export default function ProfilePage() {
  const router = useRouter();
  const user = useUser();
  const [note, setNote] = useState("");
  if (!user) return null;

  function logout() {
    clearSession();
    router.replace("/login");
  }

  return (
    <main className="mx-auto max-w-[480px]">
      <PageBanner
        title="Profile"
        image="/images/profile-photo.webp"
        tint={false}
        tall
        focus="object-[50%_30%]"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70">
            <UserRound size={22} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              {user.profile.firstName} {user.profile.lastName}
            </p>
            <p className="truncate text-xs opacity-80">{user.email}</p>
          </div>
        </div>
      </PageBanner>

      <div className="relative -mt-5 rounded-t-3xl bg-surface px-6 pb-8 pt-2">
        <Group
          title="Account Settings"
          items={[
            { label: "Personal information", Icon: CircleUser },
            { label: "Login & security", Icon: ShieldCheck },
          ]}
          onPick={(l) => setNote(`${l} isn’t available in this demo yet.`)}
        />
        <Group
          title="Preferences"
          items={[
            { label: "Notifications", Icon: Bell },
            { label: "About SaveWise", Icon: Smartphone },
          ]}
          onPick={(l) => setNote(`${l} isn’t available in this demo yet.`)}
        />

        {note && (
          <p role="status" className="mt-3 text-center text-xs text-muted">
            {note}
          </p>
        )}
        <p className="mt-6 text-center text-xs text-muted">
          SaveWise is a savings planning demo. No real money is transferred or stored.
        </p>

        <button
          onClick={logout}
          className="mt-4 flex w-full items-center justify-center gap-2 py-3 text-sm font-semibold text-red-600"
        >
          <Power size={18} aria-hidden="true" /> Log Out
        </button>
      </div>
    </main>
  );
}