export function CarteTerrain({ ville, quartier }: { ville: string; quartier: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-ebene/10 bg-ebene">
      <div className="relative flex h-64 items-center justify-center">
        <svg className="absolute inset-0 h-full w-full opacity-20" aria-hidden="true">
          <defs>
            <pattern id="grille-carte" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M28 0H0V28" fill="none" stroke="#c8b183" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grille-carte)" />
        </svg>

        <div className="relative flex flex-col items-center gap-2">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-laterite opacity-60" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-laterite" />
          </span>
          <p className="font-mono-plan text-xs uppercase tracking-wider text-aubier">{ville}</p>
          <p className="font-mono-plan text-[11px] text-sable">{quartier}</p>
        </div>
      </div>
      <p className="border-t border-aubier/10 px-4 py-3 font-mono-plan text-[11px] text-beton">
        Carte approximative — démonstration. La position exacte est communiquée après engagement.
      </p>
    </div>
  );
}
