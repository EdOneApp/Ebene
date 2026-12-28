import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-6 py-32 text-center sm:px-12">
      <svg width="160" height="160" viewBox="0 0 160 160" className="text-beton" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="1" opacity="0.4">
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 20} x2="160" y2={i * 20} strokeDasharray="2 4" />
          ))}
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 20} y1="0" x2={i * 20} y2="160" strokeDasharray="2 4" />
          ))}
        </g>
        <path d="M55 150 V40 H105 V150" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="96" cy="95" r="3" fill="currentColor" />
      </svg>

      <p className="mt-10 font-mono-plan text-xs uppercase tracking-widest text-laterite">404 — Page introuvable</p>
      <h1 className="mt-4 font-display text-4xl sm:text-5xl">Une porte dessinée sur un plan, sans pièce derrière</h1>
      <p className="mt-4 max-w-xl text-beton">
        Cette page n&apos;existe pas ou plus. Le reste du site reste accessible — reprenez depuis l&apos;accueil,
        les modèles de maisons, ou une nouvelle recherche.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-full bg-laterite px-6 py-3 font-mono-plan text-xs uppercase tracking-wider text-aubier">
          Accueil
        </Link>
        <Link href="/modeles" className="rounded-full border border-ebene/20 px-6 py-3 font-mono-plan text-xs uppercase tracking-wider">
          Modèles de maisons
        </Link>
        <Link href="/contact" className="rounded-full border border-ebene/20 px-6 py-3 font-mono-plan text-xs uppercase tracking-wider">
          Nous contacter
        </Link>
      </div>
    </section>
  );
}
