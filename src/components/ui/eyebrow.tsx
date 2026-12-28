export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`mb-5 flex items-center gap-3 font-mono-plan text-[11px] font-medium uppercase tracking-[0.32em] ${light ? "text-laterite" : "text-beton"}`}>
      <span className={`h-px w-10 ${light ? "bg-laterite" : "bg-beton"}`} /> {children}
    </p>
  );
}
