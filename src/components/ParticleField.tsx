"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

interface ParticleFieldProps {
  intense?: boolean;
  count?: number;
}

export function ParticleField({ intense = false, count = 40 }: ParticleFieldProps) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3.5 + 1,
        duration: Math.random() * 4 + 4,
        delay: Math.random() * 3,
        hue: Math.random() > 0.5 ? "gold" : "cyan",
      })),
    [count]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background:
              p.hue === "gold"
                ? intense
                  ? "radial-gradient(circle, #fff8f0 0%, #ffe8c0 50%, transparent 100%)"
                  : "radial-gradient(circle, rgba(255,232,192,0.7) 0%, transparent 100%)"
                : intense
                  ? "radial-gradient(circle, #f0ffff 0%, #c8e8f8 50%, transparent 100%)"
                  : "radial-gradient(circle, rgba(200,232,248,0.6) 0%, transparent 100%)",
            boxShadow:
              p.hue === "gold"
                ? `0 0 ${p.size * (intense ? 5 : 2)}px rgba(255, 232, 192, ${intense ? 0.7 : 0.3})`
                : `0 0 ${p.size * (intense ? 5 : 2)}px rgba(200, 232, 248, ${intense ? 0.6 : 0.25})`,
          }}
          animate={{
            y: [0, -50 - Math.random() * 40, 0],
            x: [0, (Math.random() - 0.5) * 50, 0],
            opacity: intense ? [0.2, 1, 0.2] : [0.15, 0.65, 0.15],
            scale: intense ? [1, 2.2, 1] : [1, 1.4, 1],
          }}
          transition={{
            duration: intense ? p.duration * 0.4 : p.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: p.delay,
          }}
        />
      ))}
    </div>
  );
}
