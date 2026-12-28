export function IllustrationNote({ light = false, children }: { light?: boolean; children?: React.ReactNode }) {
  return (
    <p className={`mt-6 font-mono-plan text-xs italic ${light ? "text-aubier/45" : "text-beton/80"}`}>
      {children ?? "Photos d'illustration, en attendant les photos réelles des chantiers Ébène."}
    </p>
  );
}
