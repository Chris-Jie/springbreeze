"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Sword3D } from "./Sword3D";

interface FlyingSwords3DProps {
  mode: "idle" | "orbit" | "summon" | "hidden";
}

const ORBIT_COUNT = 6;
const SUMMON_COUNT = 10;

export function FlyingSwords3D({ mode }: FlyingSwords3DProps) {
  const group = useRef<THREE.Group>(null);

  const orbitData = useMemo(
    () =>
      Array.from({ length: ORBIT_COUNT }, (_, i) => ({
        angle: (Math.PI * 2 * i) / ORBIT_COUNT,
        radius: 3.5 + (i % 2) * 0.8,
        height: (i - ORBIT_COUNT / 2) * 0.4,
        speed: 0.6 + i * 0.1,
        tilt: (i * Math.PI) / 6,
      })),
    []
  );

  const summonData = useMemo(
    () =>
      Array.from({ length: SUMMON_COUNT }, (_, i) => {
        const angle = (Math.PI * 2 * i) / SUMMON_COUNT;
        const dist = 8 + Math.random() * 4;
        return {
          start: new THREE.Vector3(
            Math.cos(angle) * dist,
            (Math.random() - 0.5) * 4,
            Math.sin(angle) * dist - 2
          ),
          delay: i * 0.08,
          rot: Math.random() * Math.PI * 2,
        };
      }),
    []
  );

  const summonRefs = useRef<THREE.Group[]>([]);
  const progress = useRef(0);

  useFrame((state, delta) => {
    if (mode === "orbit" || mode === "summon") {
      progress.current = Math.min(progress.current + delta * 0.5, 1);
    } else {
      progress.current = 0;
    }

    if (group.current && mode === "orbit") {
      group.current.rotation.y += delta * 1.2;
    }

    if (mode === "summon") {
      summonRefs.current.forEach((ref, i) => {
        if (!ref) return;
        const t = Math.max(0, Math.min(1, progress.current * 1.5 - summonData[i].delay));
        const eased = 1 - Math.pow(1 - t, 3);
        ref.position.lerpVectors(summonData[i].start, new THREE.Vector3(0, 0, 0), eased);
        ref.rotation.y = summonData[i].rot + eased * Math.PI * 4;
        ref.scale.setScalar(0.4 + eased * 0.2);
      });
    }
  });

  if (mode === "hidden") return null;

  if (mode === "summon") {
    return (
      <group>
        {summonData.map((_, i) => (
          <group
            key={i}
            ref={(el) => {
              if (el) summonRefs.current[i] = el;
            }}
            position={summonData[i].start}
          >
            <Sword3D glowing intense />
          </group>
        ))}
      </group>
    );
  }

  if (mode === "orbit") {
    return (
      <group ref={group}>
        {orbitData.map((d, i) => (
          <group
            key={i}
            position={[
              Math.cos(d.angle) * d.radius,
              d.height,
              Math.sin(d.angle) * d.radius,
            ]}
            rotation={[0, d.tilt, Math.PI / 4]}
          >
            <Sword3D glowing intense spin={d.speed} />
          </group>
        ))}
      </group>
    );
  }

  // idle - distant floating swords
  return (
    <group>
      {orbitData.map((d, i) => (
        <group
          key={i}
          position={[
            Math.cos(d.angle) * (d.radius + 2),
            d.height + 1,
            Math.sin(d.angle) * (d.radius + 2) - 3,
          ]}
          rotation={[0.3, d.tilt, Math.PI / 5]}
        >
          <Sword3D glowing={false} />
        </group>
      ))}
    </group>
  );
}
