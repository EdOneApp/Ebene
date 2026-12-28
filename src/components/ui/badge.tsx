import { cn } from "@/lib/utils";

export function Badge({ children, tone = "neutre" }: { children: React.ReactNode; tone?: "neutre" | "laterite" | "bleu" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 font-mono-plan text-[11px] uppercase tracking-wider",
        tone === "neutre" && "border-beton/30 text-beton",
        tone === "laterite" && "border-laterite/40 bg-laterite/10 text-laterite",
        tone === "bleu" && "border-bleu-plan/40 bg-bleu-plan/10 text-bleu-plan"
      )}
    >
      {children}
    </span>
  );
}
