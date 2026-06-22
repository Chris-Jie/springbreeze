"use client";

import { Sparkles } from "@react-three/drei";

export type SceneMode = "idle" | "casting" | "result";
export type CastPhase = "idle" | "summon" | "converge" | "done";

interface Scene3DProps {
  mode: SceneMode;
  castPhase: CastPhase;
}

/** 3D 仙气氛围：仅用柔和光点，不用平面几何（避免方块） */
export function Scene3D({ mode, castPhase }: Scene3DProps) {
  const isCasting = mode === "casting";
  const intense = isCasting && (castPhase === "summon" || castPhase === "converge");

  return (
    <>
      <fog attach="fog" args={["#142838", 10, 30]} />

      <ambientLight intensity={0.35} color="#c8e8ff" />
      <hemisphereLight args={["#e8f4ff", "#1a2840", 0.6]} />
      <pointLight
        position={[0, 3, 2]}
        intensity={isCasting ? 1.6 : 0.9}
        color="#ffe8c0"
        distance={20}
      />
      <pointLight position={[-4, 1, -2]} intensity={0.4} color="#a8d8f0" distance={16} />
      <pointLight position={[4, 0, -3]} intensity={0.35} color="#d8c8f0" distance={16} />

      {/* 青色仙气 */}
      <Sparkles
        count={intense ? 100 : isCasting ? 70 : 45}
        scale={[16, 12, 10]}
        position={[0, 0, -2]}
        size={intense ? 3 : 2}
        speed={intense ? 0.8 : 0.35}
        opacity={0.55}
        color="#c8e8f8"
      />

      {/* 金色仙气 */}
      <Sparkles
        count={intense ? 70 : 40}
        scale={[14, 10, 8]}
        position={[0, 0.5, -1]}
        size={intense ? 2.5 : 1.8}
        speed={0.25}
        opacity={0.4}
        color="#ffe8c0"
      />

      {/* 远景微光 */}
      <Sparkles
        count={30}
        scale={[20, 14, 12]}
        position={[0, 1, -6]}
        size={1.2}
        speed={0.15}
        opacity={0.25}
        color="#f0e8ff"
      />
    </>
  );
}
