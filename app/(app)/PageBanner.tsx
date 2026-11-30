import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-brand p-4 shadow-sm">
      <p className="text-[10px] font-semibold tracking-wide opacity-80">{label}</p>
      <p className="mt-1 text-[26px] font-bold leading-tight">{value}</p>
    </div>
  );
}

export default function PageBanner({
  title,
  subtitle,
  image,
  tint = true,
  tall = false,
  focus = "object-center",
  children,
}: {
  title: string;
  subtitle?: string;
  image: string;
  tint?: boolean;
  tall?: boolean;
  focus?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="relative overflow-hidden bg-[#9aa8a2] text-white">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="480px"
        className={`object-cover ${focus}`} 
      />
      <div
  className={`absolute inset-0 ${
    tint ? "bg-black/30" : "bg-linear-to-t from-black/70 via-black/10 to-black/20"
  }`}
/>
      <div className={`relative flex flex-col px-6 pb-14 pt-6 ${tall ? "min-h-[270px]" : ""}`}>
        <div className="relative flex items-center">
          <Link href="/home" aria-label="Back" className="absolute left-0 p-1">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="w-full text-center text-[18px] font-bold">{title}</h1>
        </div>
        {subtitle && <p className="mt-1 text-center text-xs opacity-80">{subtitle}</p>}
        <div className={tall ? "mt-auto pt-10" : "mt-5"}>{children}</div>
      </div>
    </header>
  );
}