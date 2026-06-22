"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Sword3DProps {
  glowing?: boolean;
  intense?: boolean;
  spin?: number;
}

export function Sword3D({ glowing = false, intense = false, spin = 0 }: Sword3DProps) {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (group.current && spin > 0) {
      group.current.rotation.y += delta * spin;
    }
  });

  const emissive = intense ? "#ffd080" : glowing ? "#e8c878" : "#000000";
  const emissiveIntensity = intense ? 1.2 : glowing ? 0.4 : 0;

  return (
    <group ref={group}>
      {/* 剑气光晕 */}
      {(glowing || intense) && (
        <mesh position={[0, 1, 0]}>
          <sphereGeometry args={[0.35, 16, 16]} />
          <meshBasicMaterial
            color="#ffe8b0"
            transparent
            opacity={intense ? 0.25 : 0.1}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* 剑刃 */}
      <mesh position={[0, 1.15, 0]} castShadow>
        <boxGeometry args={[0.07, 2.3, 0.018]} />
        <meshStandardMaterial
          color="#f5f0e8"
          metalness={0.95}
          roughness={0.08}
          emissive={emissive}
          emissiveIntensity={emissiveIntensity}
        />
      </mesh>

      {/* 剑脊 */}
      <mesh position={[0, 1.15, 0.012]}>
        <boxGeometry args={[0.015, 2.2, 0.005]} />
        <meshStandardMaterial
          color="#ffffff"
          metalness={1}
          roughness={0}
          emissive="#fff8e0"
          emissiveIntensity={glowing ? 0.3 : 0}
        />
      </mesh>

      {/* 剑尖 */}
      <mesh position={[0, 2.35, 0]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.07, 0.07, 0.018]} />
        <meshStandardMaterial color="#f5f0e8" metalness={0.95} roughness={0.08} />
      </mesh>

      {/* 剑格 */}
      <mesh position={[0, 0.02, 0]}>
        <boxGeometry args={[0.35, 0.05, 0.06]} />
        <meshStandardMaterial
          color="#d4a84a"
          metalness={0.85}
          roughness={0.2}
          emissive="#c89830"
          emissiveIntensity={0.15}
        />
      </mesh>

      {/* 剑柄 */}
      <mesh position={[0, -0.28, 0]}>
        <cylinderGeometry args={[0.035, 0.04, 0.45, 8]} />
        <meshStandardMaterial color="#4a2810" metalness={0.3} roughness={0.7} />
      </mesh>

      {/* 剑首 */}
      <mesh position={[0, -0.55, 0]}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshStandardMaterial
          color="#d4a84a"
          metalness={0.9}
          roughness={0.15}
          emissive="#e8c060"
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* 剑穗 */}
      <mesh position={[0, -0.65, 0]}>
        <cylinderGeometry args={[0.008, 0.003, 0.35, 4]} />
        <meshStandardMaterial
          color="#c04040"
          emissive="#802020"
          emissiveIntensity={0.1}
        />
      </mesh>
    </group>
  );
}
