"use client";

import { motion } from "framer-motion";

interface SwordTrailProps {
  angle: number;
  length?: number;
  delay?: number;
  duration?: number;
}

export function SwordTrail({
  angle,
  length = 140,
  delay = 0,
  duration = 0.5,
}: SwordTrailProps) {
  return (
    <motion.div
      className="pointer-events-none absolute left-1/2 top-1/2 origin-left"
      style={{
        width: length,
        height: 4,
        marginTop: -2,
        rotate: angle,
        background:
          "linear-gradient(90deg, transparent 0%, rgba(200,232,248,0.6) 20%, rgba(255,240,200,1) 50%, rgba(255,232,192,0.8) 70%, transparent 100%)",
        boxShadow:
          "0 0 16px rgba(255,232,192,0.9), 0 0 32px rgba(200,232,248,0.5), 0 0 48px rgba(255,200,120,0.3)",
        borderRadius: 2,
      }}
      initial={{ scaleX: 0, opacity: 0 }}
      animate={{ scaleX: [0, 1.4, 0], opacity: [0, 1, 0] }}
      transition={{ duration, delay, ease: "easeOut" }}
    />
  );
}
