"use client";
import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import map from "@/lib/ci-map.json";

const cities = map.cities as unknown as Record<string, [number, number]>;

const SITES = [
  { key: "Yamoussoukro", href: "/terrains/yamoussoukro-1/", label: "Yamoussoukro" },
  { key: "Anyama", href: "/terrains/anyama-1/", label: "Anyama" },
  { key: "Bouaké", href: "/terrains/bouake-1/", label: "Bouaké" },
];

/** Côte d'Ivoire (Natural Earth), avec les terrains Ébène et le quartier Abidjan en zoom. */
export function CIMap({ className = "" }: { className?: string }) {
  const [hover, setHover] = useState<string | null>(null);
  const [hx, hy] = cities.Abidjan;
  const Z = { x: hx - 50, y: hy - 40, w: 90, h: 70 };
  return (
    <div className={`relative overflow-hidden rounded-[32px] bg-nuit ${className}`}>
      <div className="eb-blueprint absolute inset-0 opacity-80" />
      <svg viewBox={`0 0 ${map.w} ${map.h}`} className="relative h-full w-full">
        <defs>
          <linearGradient id="ci-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#8c7a6d" stopOpacity=".45" />
            <stop offset="1" stopColor="#19120d" stopOpacity=".7" />
          </linearGradient>
          <filter id="ci-glow">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>
        <motion.path d={map.d} fill="url(#ci-fill)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.5 }} />
        <motion.path d={map.d} fill="none" stroke="#cc9e4f" strokeWidth="2" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2.4, ease: "easeInOut" }} />
        <rect x={Z.x} y={Z.y} width={Z.w} height={Z.h} fill="none" stroke="#f2e8d6" strokeOpacity=".35" strokeDasharray="3 4" rx="6" />
        {(() => {
          const [x, y] = cities.Yamoussoukro;
          return (
            <motion.path
              d={`M${hx},${hy} Q${(hx + x) / 2 + 50},${(hy + y) / 2 - 20} ${x},${y}`}
              fill="none"
              stroke="#cc9e4f"
              strokeOpacity=".7"
              strokeWidth="1.6"
              strokeDasharray="5 7"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, delay: 1.2 }}
            />
          );
        })()}
        <Pin x={cities.Yamoussoukro[0]} y={cities.Yamoussoukro[1]} label="Yamoussoukro" href="/terrains/yamoussoukro-1/" hover={hover} setHover={setHover} big />
        <Pin x={cities.Bouaké[0]} y={cities.Bouaké[1]} label="Bouaké" href="/terrains/bouake-1/" hover={hover} setHover={setHover} big />
        <circle cx={hx} cy={hy} r="20" fill="#cc9e4f" opacity=".35" filter="url(#ci-glow)" />
        <circle cx={hx} cy={hy} r="5" fill="#fff" />
        {["San-Pédro", "Korhogo", "Man"].map((n) => (
          <g key={n}>
            <circle cx={cities[n][0]} cy={cities[n][1]} r="2.5" fill="#f2e8d6" opacity=".45" />
            <text x={cities[n][0] + 7} y={cities[n][1] + 4} fill="#f2e8d6" fillOpacity=".35" fontSize="12">
              {n}
            </text>
          </g>
        ))}
      </svg>

      <div className="absolute bottom-4 right-4 w-[46%] min-w-[180px] overflow-hidden rounded-2xl border border-laterite/30 bg-nuit/85 backdrop-blur md:bottom-6 md:right-6">
        <p className="px-3 pt-2 font-mono-plan text-[10px] font-medium uppercase tracking-[0.2em] text-laterite">Grand Abidjan</p>
        <svg viewBox={`${Z.x} ${Z.y} ${Z.w} ${Z.h}`} className="block h-auto w-full">
          <path d={map.d} fill="#19120d" stroke="#cc9e4f" strokeWidth=".6" />
          <rect x={Z.x} y={hy + 2} width={Z.w} height={Z.h} fill="#1f3c5b" opacity=".4" />
          <Pin x={cities.Anyama[0]} y={cities.Anyama[1]} label="Anyama" href="/terrains/anyama-1/" hover={hover} setHover={setHover} scale={0.2} />
          <g>
            <circle cx={hx} cy={hy} r="1.6" fill="#fff" />
            <text x={hx + 2.5} y={hy + 4.5} fill="#fff" fontSize="3.6" fontWeight="600">
              Abidjan
            </text>
          </g>
        </svg>
      </div>

      <div className="absolute left-4 top-4 flex flex-wrap gap-2 md:left-6 md:top-6">
        {SITES.map((s) => (
          <Link
            key={s.key}
            href={s.href}
            onMouseEnter={() => setHover(s.key)}
            onMouseLeave={() => setHover(null)}
            className={`rounded-full px-3 py-1.5 font-mono-plan text-xs font-medium backdrop-blur transition ${hover === s.key ? "bg-laterite text-ebene" : "bg-white/10 text-white"}`}
          >
            {s.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

function Pin({ x, y, label, href, hover, setHover, big = false, scale = 1 }: { x: number; y: number; label: string; href: string; hover: string | null; setHover: (s: string | null) => void; big?: boolean; scale?: number }) {
  const on = hover === label;
  const r = (big ? 9 : 8) * scale;
  return (
    <Link href={href} onMouseEnter={() => setHover(label)} onMouseLeave={() => setHover(null)} aria-label={`Terrains à ${label}`}>
      <g style={{ cursor: "pointer" }}>
        <circle cx={x} cy={y} r={r * 2.4} fill="#cc9e4f" opacity={on ? 0.5 : 0.2}>
          <animate attributeName="r" values={`${r};${r * 3};${r}`} dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values=".6;0;.6" dur="2.4s" repeatCount="indefinite" />
        </circle>
        <circle cx={x} cy={y} r={r} fill="#cc9e4f" stroke="#120d0a" strokeWidth={2 * scale} />
        <text x={x + r * 1.6} y={y + r * 0.5} fill="#fff" fontSize={16 * scale} fontWeight="700" fontFamily="var(--font-oswald)">
          {label}
        </text>
      </g>
    </Link>
  );
}
