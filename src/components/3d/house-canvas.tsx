"use client";

import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { HouseModel, type HouseModelProps } from "./house-model";
import { Suspense } from "react";
import { CanvasErrorBoundary } from "./canvas-error-boundary";

export function HouseCanvas({
  className,
  cameraPosition = [4.2, 2.6, 4.6],
  ...houseProps
}: HouseModelProps & { className?: string; cameraPosition?: [number, number, number] }) {
  return (
    <div className={className} aria-hidden="true">
      <CanvasErrorBoundary className="h-full w-full">
        <Canvas
          dpr={[1, 1.75]}
          shadows
          camera={{ position: cameraPosition, fov: 38 }}
          gl={{ antialias: true, alpha: true, failIfMajorPerformanceCaveat: false }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", (e) => e.preventDefault());
          }}
        >
          <ambientLight intensity={0.55} />
          <directionalLight position={[5, 6, 3]} intensity={1.4} castShadow />
          <directionalLight position={[-4, 2, -3]} intensity={0.3} color="#c8b183" />
          <Suspense fallback={null}>
            <HouseModel {...houseProps} />
            <Environment preset="city" environmentIntensity={0.35} />
          </Suspense>
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
