import Link from "next/link";
import { SCENES } from "./scenes-data";
import { LogoMark } from "@/components/layout/logo-mark";

export function HomeStatic() {
  return (
    <div className="bg-ebene px-6 py-20 text-aubier sm:px-12">
      <p className="font-mono-plan text-xs uppercase tracking-widest text-sable">Version sans animation</p>
      <h1 className="mt-4 max-w-2xl font-display text-4xl sm:text-6xl">De la terre au toit</h1>
      <p className="mt-4 max-w-xl text-aubier/80">
        Les animations sont réduites. Voici le même parcours, en neuf étapes, lisible sans défilement scénarisé.
      </p>

      <ol className="mt-16 flex flex-col gap-14">
        {SCENES.map((scene) => (
          <li key={scene.id} className="border-t border-aubier/15 pt-8">
            <div className="flex items-center gap-3 text-sable">
              <LogoMark className="h-5 w-5" />
              <span className="font-mono-plan text-xs uppercase tracking-widest">
                Scène {scene.numero.toString().padStart(2, "0")} — {scene.comprendre}
              </span>
            </div>
            <h2 className="mt-3 font-display text-3xl">{scene.titre}</h2>
            <p className="mt-2 max-w-xl text-aubier/80">{scene.texte}</p>
            {scene.action && (
              <Link
                href={scene.action.href}
                className="mt-4 inline-block rounded-full bg-laterite px-5 py-2.5 font-mono-plan text-xs uppercase tracking-wider text-aubier"
              >
                {scene.action.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
