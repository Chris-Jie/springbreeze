"use client";

import { motion } from "framer-motion";
import { Sword } from "./Sword";

const IDLE_SWORDS = [
  { x: "5%", y: "10%", size: 76, rotate: -40, duration: 6 },
  { x: "91%", y: "12%", size: 72, rotate: 45, duration: 7 },
  { x: "3%", y: "74%", size: 64, rotate: 30, duration: 8 },
  { x: "93%", y: "70%", size: 68, rotate: -55, duration: 6.5 },
  { x: "47%", y: "2%", size: 58, rotate: 5, duration: 7.5 },
  { x: "20%", y: "92%", size: 54, rotate: 20, duration: 8.5 },
  { x: "78%", y: "90%", size: 56, rotate: -25, duration: 7 },
];

interface FlyingSwordsProps {
  mode: "idle" | "orbit" | "hidden";
}

export function FlyingSwords({ mode }: FlyingSwordsProps) {
  if (mode === "hidden") return null;

  if (mode === "orbit") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 10 }).map((_, i) => {
          const angle = (360 / 10) * i;
          return (
            <motion.div
              key={i}
              className="absolute left-1/2 top-[42%]"
              style={{ marginLeft: -22, marginTop: -70 }}
              animate={{ rotate: [angle, angle + 360] }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: "linear",
                delay: i * 0.04,
              }}
            >
              <motion.div
                style={{ translate: "0 -200px" }}
                animate={{
                  scale: [0.7, 1.3, 0.7],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <Sword size={75} glow intense />
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {IDLE_SWORDS.map((s, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: s.x, top: s.y }}
          animate={{
            y: [0, -20, 0],
            rotate: [s.rotate, s.rotate + 10, s.rotate],
            opacity: [0.12, 0.38, 0.12],
          }}
          transition={{
            duration: s.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.35,
          }}
        >
          <Sword size={s.size} glow={false} />
        </motion.div>
      ))}
    </div>
  );
}
