"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { Scene3D, type CastPhase, type SceneMode } from "./three/Scene3D";

interface SceneCanvasProps {
  mode: SceneMode;
  castPhase: CastPhase;
}

export function SceneCanvas({ mode, castPhase }: SceneCanvasProps) {
  return (
    <div className="pointer-events-none absolute inset-0">
      <Canvas
        camera={{ position: [0, 0.5, 6.5], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <Scene3D mode={mode} castPhase={castPhase} />
        </Suspense>
      </Canvas>
    </div>
  );
}
