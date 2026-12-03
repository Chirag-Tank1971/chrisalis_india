"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

const fmt = (mins: number) => {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  const suffix = h >= 12 ? "pm" : "am";
  const h12 = h % 12 || 12;
  return m ? `${h12}:${String(m).padStart(2, "0")} ${suffix}` : `${h12} ${suffix}`;
};

/** Live "Open now · closes 8:30 pm" label, calculated in Jaipur time. */
export function OpenStatus({ className = "", showClock = false }: { className?: string; showClock?: boolean }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 30_000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  if (!now) return <span className={className} aria-hidden>&nbsp;</span>;

  const [h, m] = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    .format(now)
    .split(":")
    .map(Number);
  const mins = h * 60 + m;
  const open = toMin(site.openHours.open);
  const close = toMin(site.openHours.close);
  const isOpen = mins >= open && mins < close;
  const label = isOpen
    ? `Open now · closes ${fmt(close)}`
    : mins < open
      ? `Closed · opens today ${fmt(open)}`
      : `Closed · opens tomorrow ${fmt(open)}`;

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className={`relative inline-flex h-2 w-2 rounded-full ${isOpen ? "bg-emerald-500" : "bg-gold"}`}>
        {isOpen && <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/70" />}
      </span>
      <span>{label}</span>
      {showClock && <span className="opacity-60">Jaipur {fmt(mins)}</span>}
    </span>
  );
}
