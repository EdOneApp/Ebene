"use client";
import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

type Props = { href: string; children: ReactNode; variant?: "gold" | "light" | "dark" | "ghost"; className?: string; external?: boolean };

const styles = {
  gold: "eb-gold-fill text-ebene shadow-[0_18px_40px_-14px_rgba(168,118,47,.8)]",
  light: "bg-aubier text-ebene",
  dark: "bg-ebene text-aubier",
  ghost: "border border-current/30 text-current hover:bg-current/5",
};

/** Bouton pilule magnétique, avec reflet au survol. */
export function MagneticButton({ href, children, variant = "gold", className, external }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18 });
  const sy = useSpring(y, { stiffness: 220, damping: 18 });
  const move = (e: React.PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r || e.pointerType !== "mouse") return;
    x.set((e.clientX - r.left - r.width / 2) * 0.22);
    y.set((e.clientY - r.top - r.height / 2) * 0.3);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  const inner = (
    <motion.span
      ref={ref}
      style={{ x: sx, y: sy }}
      onPointerMove={move}
      onPointerLeave={reset}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 font-mono-plan text-xs uppercase tracking-wider transition-colors",
        styles[variant],
        className,
      )}
    >
      <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[130%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-[330%]" />
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </motion.span>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block">
      {inner}
    </a>
  ) : (
    <Link href={href} className="inline-block">
      {inner}
    </Link>
  );
}
