"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HouseCanvas } from "@/components/3d/house-canvas";
import { useDemo } from "@/components/providers/demo-provider";
import { SCENES } from "./scenes-data";
import { cn } from "@/lib/utils";
import { HomeStatic } from "./home-static";
import { img } from "@/lib/images";

function sceneWeight(continuous: number, index: number) {
  const d = Math.abs(continuous - index);
  return Math.max(0, 1 - d * 1.4);
}

export function HomeExperience() {
  const { reduireAnimations } = useDemo();
  const containerRef = useRef<HTMLDivElement>(null);
  const [continuous, setContinuous] = useState(0);
  const [houseProgress, setHouseProgress] = useState(0.02);

  useEffect(() => {
    if (reduireAnimations) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.4,
        onUpdate: (self) => {
          const c = self.progress * (SCENES.length - 1);
          setContinuous(c);
          const i = Math.floor(c);
          const t = c - i;
          const a = SCENES[Math.min(i, SCENES.length - 1)].houseProgress;
          const b = SCENES[Math.min(i + 1, SCENES.length - 1)].houseProgress;
          setHouseProgress(a + (b - a) * t);
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reduireAnimations]);

  function allerALaScene(index: number) {
    const el = containerRef.current;
    if (!el) return;
    const target = el.offsetTop + (index / (SCENES.length - 1)) * (el.scrollHeight - window.innerHeight);
    window.scrollTo({ top: target, behavior: "smooth" });
  }

  useEffect(() => {
    if (reduireAnimations) return;
    function onKey(e: KeyboardEvent) {
      if (document.activeElement?.tagName === "SELECT" || document.activeElement?.tagName === "INPUT") return;
      const current = Math.round(continuous);
      if (e.key === "ArrowDown" || e.key === "PageDown") allerALaScene(Math.min(SCENES.length - 1, current + 1));
      if (e.key === "ArrowUp" || e.key === "PageUp") allerALaScene(Math.max(0, current - 1));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [continuous, reduireAnimations]);

  if (reduireAnimations) return <HomeStatic />;

  const activeIndex = Math.round(continuous);

  return (
    <div ref={containerRef} className="relative" style={{ height: `${SCENES.length * 100}vh` }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-ebene">
        {SCENES.map((scene, i) => {
          if (!scene.image) return null;
          const weight = sceneWeight(continuous, i);
          if (weight < 0.02) return null;
          return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={scene.id}
              src={img(scene.image, 1800, 55)}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ opacity: weight * 0.4 }}
            />
          );
        })}

        <HouseCanvas className="absolute inset-0" progress={houseProgress} autoRotate />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ebene/85 via-ebene/20 to-ebene/50" />

        {SCENES.map((scene, i) => {
          const weight = sceneWeight(continuous, i);
          if (weight < 0.02) return null;
          return (
            <div
              key={scene.id}
              className="absolute inset-0 flex flex-col items-start justify-end px-6 pb-28 sm:px-12 sm:pb-32 lg:px-20"
              style={{ opacity: weight, transform: `translateY(${(1 - weight) * 24}px)` }}
            >
              <span className="font-mono-plan text-xs tracking-widest text-sable">
                SCÈNE {scene.numero.toString().padStart(2, "0")} / {SCENES.length.toString().padStart(2, "0")}
              </span>
              <h2 className="mt-3 max-w-2xl font-display text-4xl text-aubier sm:text-6xl">{scene.titre}</h2>
              <p className="mt-2 font-mono-plan text-xs uppercase tracking-wider text-sable">{scene.comprendre}</p>
              <p className="mt-4 max-w-xl text-base text-aubier/90 sm:text-lg">{scene.texte}</p>
              {scene.action && (
                <Link
                  href={scene.action.href}
                  className="mt-6 rounded-full bg-laterite px-6 py-3 font-mono-plan text-xs uppercase tracking-wider text-aubier transition-transform hover:scale-105"
                >
                  {scene.action.label}
                </Link>
              )}
            </div>
          );
        })}

        <button
          onClick={() => allerALaScene(SCENES.length - 1)}
          className="absolute right-4 top-20 z-10 rounded-full border border-aubier/30 px-4 py-2 font-mono-plan text-[11px] uppercase tracking-wider text-aubier hover:bg-aubier/10 sm:right-8"
        >
          Passer l&apos;introduction
        </button>

        <div className="absolute right-4 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-end gap-3 sm:flex sm:right-8">
          {SCENES.map((scene, i) => (
            <button
              key={scene.id}
              onClick={() => allerALaScene(i)}
              aria-label={`Aller à la scène ${scene.numero} : ${scene.titre}`}
              aria-current={activeIndex === i}
              className="group flex items-center gap-2"
            >
              <span
                className={cn(
                  "font-mono-plan text-[10px] text-aubier/0 transition-colors group-hover:text-aubier/70",
                  activeIndex === i && "text-aubier/90"
                )}
              >
                {scene.titre}
              </span>
              <span
                className={cn(
                  "h-px w-6 bg-aubier/30 transition-all",
                  activeIndex === i && "w-10 bg-laterite"
                )}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
