import { cn } from "@/lib/utils";

/** Annotation façon plan d'architecte : une cote, un montant, une référence. */
export function Cote({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-1 border-l-2 border-bleu-plan/40 pl-3", className)}>
      <span className="font-mono-plan text-[10px] uppercase tracking-wider text-beton">{label}</span>
      <span className="font-mono-plan text-sm text-bleu-plan">{value}</span>
    </div>
  );
}
