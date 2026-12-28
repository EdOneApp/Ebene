"use client";
import { useEffect, useState } from "react";

const ZONES = [
  { city: "Abidjan", tz: "Africa/Abidjan" },
  { city: "Paris", tz: "Europe/Paris" },
  { city: "Montréal", tz: "America/Toronto" },
  { city: "New York", tz: "America/New_York" },
];

/** Horloges en direct : Abidjan face aux principales villes de la diaspora. */
export function WorldClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    // L'heure ne peut être connue qu'après le montage côté client (évite une
    // incohérence d'hydratation entre le rendu serveur et le navigateur).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000 * 15);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {ZONES.map((z, i) => (
        <div key={z.city} className={`rounded-3xl p-5 ${i === 0 ? "bg-ebene text-white" : "bg-white text-ebene ring-1 ring-ebene/8"}`}>
          <p className={`font-mono-plan text-[10px] font-semibold uppercase tracking-[0.25em] ${i === 0 ? "text-laterite" : "text-beton"}`}>{z.city}</p>
          <p className="mt-2 font-display text-4xl font-semibold tabular-nums">
            {now ? new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: z.tz }).format(now) : "--:--"}
          </p>
        </div>
      ))}
    </div>
  );
}
