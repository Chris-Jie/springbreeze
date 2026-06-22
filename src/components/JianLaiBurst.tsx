"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Sword } from "./Sword";
import { SwordTrail } from "./SwordTrail";

interface FlyingSwordSpec {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  rotate: number;
  size: number;
  delay: number;
}

const BURST_SWORDS: FlyingSwordSpec[] = [
  { startX: -15, startY: 10, endX: 48, endY: 42, rotate: 35, size: 90, delay: 0 },
  { startX: 115, startY: 8, endX: 52, endY: 40, rotate: -30, size: 85, delay: 0.05 },
  { startX: -10, startY: 85, endX: 46, endY: 52, rotate: 55, size: 80, delay: 0.1 },
  { startX: 110, startY: 80, endX: 54, endY: 50, rotate: -50, size: 88, delay: 0.08 },
  { startX: 50, startY: -12, endX: 50, endY: 38, rotate: 0, size: 95, delay: 0.03 },
  { startX: 20, startY: 110, endX: 48, endY: 55, rotate: 70, size: 75, delay: 0.12 },
  { startX: 80, startY: 108, endX: 52, endY: 54, rotate: -65, size: 78, delay: 0.15 },
  { startX: -8, startY: 45, endX: 44, endY: 46, rotate: 20, size: 82, delay: 0.06 },
  { startX: 108, startY: 42, endX: 56, endY: 44, rotate: -18, size: 86, delay: 0.09 },
  { startX: 35, startY: -8, endX: 47, endY: 40, rotate: 10, size: 70, delay: 0.14 },
  { startX: 65, startY: -8, endX: 53, endY: 40, rotate: -8, size: 72, delay: 0.11 },
  { startX: 5, startY: 60, endX: 42, endY: 48, rotate: 40, size: 68, delay: 0.18 },
];

interface JianLaiBurstProps {
  active: boolean;
  phase: "idle" | "summon" | "converge" | "done";
}

export function JianLaiBurst({ active, phase }: JianLaiBurstProps) {
  if (!active) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* 剑来 大字 */}
      <AnimatePresence>
        {(phase === "summon" || phase === "converge") && (
          <motion.div
            key="jianlai-text"
            className="absolute inset-0 z-20 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.span
              className="text-ethereal-gradient select-none text-6xl font-black tracking-[0.6em] sm:text-8xl"
              initial={{ scale: 3, opacity: 0, filter: "blur(20px)" }}
              animate={{
                scale: [3, 0.9, 1.05, 1],
                opacity: [0, 1, 1, 0.6],
                filter: ["blur(20px)", "blur(0px)", "blur(0px)", "blur(4px)"],
              }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              剑来
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 万剑归宗 */}
      {BURST_SWORDS.map((s, i) => {
        const trailAngle =
          Math.atan2(s.endY - s.startY, s.endX - s.startX) * (180 / Math.PI);

        return (
          <motion.div
            key={i}
            className="absolute"
            style={{ left: `${s.startX}%`, top: `${s.startY}%` }}
            initial={{ opacity: 0 }}
            animate={
              phase === "summon" || phase === "converge"
                ? {
                    left: [`${s.startX}%`, `${s.endX}%`],
                    top: [`${s.startY}%`, `${s.endY}%`],
                    opacity: [0, 1, 1, 0],
                    scale: [0.5, 1.2, 0.3],
                    rotate: [s.rotate, s.rotate + 180, s.rotate + 360],
                  }
                : { opacity: 0 }
            }
            transition={{
              duration: phase === "converge" ? 0.65 : 1.2,
              delay: s.delay,
              ease: [0.2, 0, 0.1, 1],
            }}
          >
            {(phase === "summon" || phase === "converge") && (
              <SwordTrail angle={trailAngle} length={s.size * 1.5} delay={s.delay} />
            )}
            <Sword size={s.size} glow intense={phase === "converge"} />
          </motion.div>
        );
      })}

      {/* 汇聚闪光 */}
      <AnimatePresence>
        {phase === "converge" && (
          <motion.div
            key="flash"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: [0, 4, 6], opacity: [1, 0.7, 0] }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <div
              className="rounded-full"
              style={{
                width: 200,
                height: 200,
                background:
                  "radial-gradient(circle, rgba(255,240,200,0.9) 0%, rgba(232,168,76,0.5) 30%, transparent 70%)",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
