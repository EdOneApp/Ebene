"use client";

import { useState } from "react";
import { HouseCanvas } from "@/components/3d/house-canvas";

export function FicheModele3D() {
  const [coupe, setCoupe] = useState(1);

  return (
    <div className="rounded-2xl border border-ebene/10 bg-ebene p-4">
      <HouseCanvas className="h-[360px] w-full" progress={coupe} autoRotate />
      <label className="mt-4 flex flex-col gap-2 font-mono-plan text-[11px] uppercase tracking-wider text-sable">
        Plan 2D → maquette 3D
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={coupe}
          onChange={(e) => setCoupe(Number(e.target.value))}
          className="accent-laterite"
        />
      </label>
      <p className="mt-2 font-mono-plan text-[11px] text-beton">Faites glisser pour passer du plan à la maquette, puis à la maison finie.</p>
    </div>
  );
}
