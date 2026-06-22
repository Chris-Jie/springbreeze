"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

interface SpeedLinesProps {
  active: boolean;
}

export function SpeedLines({ active }: SpeedLinesProps) {
  const lines = useMemo(
    () =>
      Array.from({ length: 32 }, (_, i) => ({
        id: i,
        angle: (360 / 32) * i,
        length: 50 + Math.random() * 80,
        delay: Math.random() * 0.25,
        width: 1 + Math.random() * 2,
      })),
    []
  );

  if (!active) return null;

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
      {lines.map((l) => (
        <motion.div
          key={l.id}
          className="absolute origin-center"
          style={{
            width: l.width,
            height: l.length,
            background:
              "linear-gradient(180deg, transparent, rgba(255,232,192,0.8), rgba(200,232,248,0.4), transparent)",
            rotate: l.angle,
            translate: "0 -48vh",
            boxShadow: "0 0 8px rgba(255,232,192,0.5)",
          }}
          initial={{ opacity: 0, scaleY: 0 }}
          animate={{
            opacity: [0, 1, 0],
            scaleY: [0, 1.8, 2.5],
          }}
          transition={{
            duration: 0.7,
            delay: l.delay,
            repeat: Infinity,
            repeatDelay: 0.25,
          }}
        />
      ))}
    </div>
  );
}
