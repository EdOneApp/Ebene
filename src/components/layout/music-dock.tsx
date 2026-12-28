"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Bande-son du site, en boucle. Les navigateurs bloquent la lecture sans geste :
 * on tente la lecture après le chargement, puis au premier clic / toucher / touche.
 * Le choix « couper le son » est mémorisé.
 */
export function MusicDock() {
  const audio = useRef<HTMLAudioElement>(null);
  const wanted = useRef(true);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = audio.current;
    if (!el) return;
    el.volume = 0.3;
    try {
      wanted.current = window.localStorage.getItem("ebene-son") !== "off";
    } catch {
      /* localStorage indisponible */
    }
    let disposed = false;
    const events = ["pointerdown", "keydown", "touchstart"] as const;
    const remove = () => events.forEach((e) => window.removeEventListener(e, gesture));
    const start = () => {
      if (!wanted.current || !el.paused) return;
      el.play()
        .then(() => {
          if (!disposed) remove();
        })
        .catch(() => {});
    };
    function gesture(event: Event) {
      if ((event.target as HTMLElement)?.closest?.(".eb-music")) return;
      start();
    }
    if (wanted.current) {
      start();
      window.addEventListener("ebene:charge", start);
      events.forEach((e) => window.addEventListener(e, gesture, { passive: true }));
    }
    return () => {
      disposed = true;
      remove();
      window.removeEventListener("ebene:charge", start);
    };
  }, []);

  function toggle() {
    const el = audio.current;
    if (!el) return;
    wanted.current = el.paused;
    try {
      window.localStorage.setItem("ebene-son", wanted.current ? "on" : "off");
    } catch {
      /* localStorage indisponible */
    }
    if (wanted.current) el.play().catch(() => {});
    else el.pause();
  }

  return (
    <div className="eb-music fixed bottom-6 right-4 z-[70] sm:right-8">
      <audio
        ref={audio}
        src="/audio/ambiance.mp3"
        loop
        autoPlay
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <button type="button" onClick={toggle} disabled={failed} aria-label={playing ? "Couper le son" : "Activer le son"} aria-pressed={playing}>
        {playing ? (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2 6v4h2.5l3 2.5v-9L4.5 6H2Z" fill="currentColor" />
            <path d="M10.2 5.3a3.6 3.6 0 0 1 0 5.4M12 3.6a6.3 6.3 0 0 1 0 8.8" stroke="var(--color-laterite)" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2 6v4h2.5l3 2.5v-9L4.5 6H2Z" fill="currentColor" />
            <path d="M10.5 6.5 14 10M14 6.5l-3.5 3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
        )}
        <span className="lbl">{failed ? "Son indisponible" : playing ? "Couper le son" : "Activer le son"}</span>
        <span className={`eb-eq ${playing ? "on" : ""}`} aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
      </button>
    </div>
  );
}
