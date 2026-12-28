export type FriseItem = {
  numero: string;
  titre: string;
  description?: string;
};

/** Frise horizontale réutilisée par /methode (étapes de construction) et /florent (parcours). */
export function Frise({ items }: { items: FriseItem[] }) {
  return (
    <div className="relative">
      <ol className="no-scrollbar flex gap-0 overflow-x-auto pb-4">
        {items.map((item, i) => (
          <li key={item.numero + item.titre} className="relative flex min-w-[220px] max-w-[260px] shrink-0 flex-col gap-3 pr-8">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-laterite/50 font-mono-plan text-xs text-laterite">
                {item.numero}
              </span>
              {i < items.length - 1 && <span className="h-px flex-1 bg-ebene/15" aria-hidden="true" />}
            </div>
            <h3 className="font-display text-lg">{item.titre}</h3>
            {item.description && <p className="text-sm text-beton">{item.description}</p>}
          </li>
        ))}
      </ol>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-aubier to-transparent"
      />
    </div>
  );
}
