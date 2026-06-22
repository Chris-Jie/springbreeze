"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useRef, useState } from "react";
import { FlyingSwords } from "./FlyingSwords";
import { JianLaiBurst } from "./JianLaiBurst";
import { ParticleField } from "./ParticleField";
import { SceneCanvas } from "./SceneCanvas";
import { SpeedLines } from "./SpeedLines";
import { Sword } from "./Sword";

type AppState = "idle" | "casting" | "result";
type CastPhase = "idle" | "summon" | "converge" | "done";
type Answer = "可" | "不可";

const ANSWERS: Answer[] = ["可", "不可"];

const QUOTES_YES = [
  "春风已至，剑意所指，此行可往。",
  "天道昭昭，一念既起，当勇往直前。",
  "心灯明处，便是归途，去吧。",
];

const QUOTES_NO = [
  "山高路远，暂且按兵，待时而动。",
  "剑未出鞘，时机未至，莫要强求。",
  "浮云遮月，且待云开，不宜此时。",
  "春风不语即随本心——此事尚需等待。",
];

function rollAnswer(): Answer {
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return ANSWERS[buf[0] % 2];
  }
  return ANSWERS[Math.floor(Math.random() * 2)];
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function SpringBreezeApp() {
  const [state, setState] = useState<AppState>("idle");
  const [castPhase, setCastPhase] = useState<CastPhase>("idle");
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [quote, setQuote] = useState("");
  const [resultKey, setResultKey] = useState(0);
  const [shake, setShake] = useState(false);
  const [ripples, setRipples] = useState<number[]>([]);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const isCastingRef = useRef(false);
  const pendingAnswerRef = useRef<Answer | null>(null);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  const schedule = (fn: () => void, ms: number) => {
    timersRef.current.push(setTimeout(fn, ms));
  };

  const handleAsk = useCallback(() => {
    if (isCastingRef.current) return;

    const result = rollAnswer();
    pendingAnswerRef.current = result;

    clearTimers();
    isCastingRef.current = true;
    setState("casting");
    setCastPhase("summon");
    setAnswer(null);
    setQuote("");
    setShake(false);
    setRipples((prev) => [...prev, Date.now()]);

    schedule(() => setShake(true), 150);
    schedule(() => setShake(false), 650);
    schedule(() => setCastPhase("converge"), 1200);
    schedule(() => {
      setShake(true);
      setCastPhase("done");
    }, 1900);
    schedule(() => setShake(false), 2350);
    schedule(() => {
      const finalAnswer = pendingAnswerRef.current ?? rollAnswer();
      setAnswer(finalAnswer);
      setQuote(pickRandom(finalAnswer === "可" ? QUOTES_YES : QUOTES_NO));
      setResultKey((k) => k + 1);
      setState("result");
      setCastPhase("idle");
      isCastingRef.current = false;
      pendingAnswerRef.current = null;
    }, 2800);
  }, []);

  const handleReset = useCallback(() => {
    clearTimers();
    isCastingRef.current = false;
    pendingAnswerRef.current = null;
    setState("idle");
    setCastPhase("idle");
    setAnswer(null);
    setQuote("");
    setShake(false);
  }, []);

  const isCasting = state === "casting";

  return (
    <motion.div
      className="ethereal-bg relative h-screen w-full overflow-hidden"
      animate={
        shake
          ? { x: [0, -10, 12, -8, 10, -4, 0], y: [0, 6, -8, 5, -6, 3, 0] }
          : { x: 0, y: 0 }
      }
      transition={{ duration: 0.45 }}
    >
      {/* 3D 仙气底层 */}
      <SceneCanvas mode={state} castPhase={castPhase} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0c1824]/20 via-transparent to-[#0c1824]/50" />

      {/* 2D 剑来动效层 */}
      <ParticleField intense={isCasting} count={isCasting ? 55 : 30} />
      <FlyingSwords mode={isCasting ? "orbit" : state === "result" ? "hidden" : "idle"} />
      <JianLaiBurst active={isCasting} phase={castPhase} />
      <SpeedLines active={castPhase === "converge" || castPhase === "done"} />

      {/* 剑气涟漪 */}
      <AnimatePresence>
        {ripples.map((id) => (
          <motion.div
            key={id}
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#ffe8c0]/40"
            style={{ width: 120, height: 120 }}
            initial={{ scale: 0.3, opacity: 0.8 }}
            animate={{ scale: 5, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.2, ease: "easeOut" }}
          />
        ))}
      </AnimatePresence>

      {/* 汇聚光晕 */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: 500,
          height: 500,
          background:
            "radial-gradient(circle, rgba(255,232,192,0.15) 0%, rgba(200,232,248,0.06) 40%, transparent 70%)",
        }}
        animate={{
          scale: isCasting ? [1, 1.6, 1.3] : state === "result" ? 1.2 : [1, 1.12, 1],
          opacity: isCasting ? [0.4, 0.9, 0.6] : state === "result" ? 0.8 : 0.45,
        }}
        transition={{
          duration: isCasting ? 1.2 : 4,
          repeat: isCasting ? 0 : Infinity,
          ease: "easeInOut",
        }}
      />

      {/* UI：待机 / 施法 */}
      {state !== "result" && (
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 sm:px-6">
          <motion.header
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 text-center sm:mb-6"
          >
            <motion.h1
              className="text-ethereal-gradient text-5xl font-black tracking-[0.35em] sm:text-6xl md:text-7xl"
              animate={{
                letterSpacing: isCasting ? "0.55em" : "0.35em",
                scale: isCasting ? [1, 1.06, 1] : 1,
              }}
              transition={{ duration: 0.8 }}
            >
              春风
            </motion.h1>
            <p className="mt-2 text-xs tracking-[0.25em] text-[#c8e8f8]/60 sm:text-sm">
              遇事不决 · 可问春风
            </p>
          </motion.header>

          <div className="relative mb-6 flex h-52 items-center justify-center sm:mb-8 sm:h-64">
            <AnimatePresence mode="wait">
              {isCasting && castPhase === "done" ? (
                <motion.div
                  key="burst-sword"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: [0, 2.2, 1.3],
                    opacity: [0, 1, 1],
                    rotate: [0, 1080],
                  }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                >
                  <Sword size={160} glow intense />
                </motion.div>
              ) : !isCasting ? (
                <motion.div
                  key="idle-sword"
                  animate={{ opacity: 0.65, y: [0, -14, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Sword size={200} glow />
                </motion.div>
              ) : null}
            </AnimatePresence>

            {isCasting && (
              <>
                {[0, 1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    className="absolute rounded-full border-2 border-[#ffe8c0]/40"
                    style={{ width: 80 + i * 45, height: 80 + i * 45 }}
                    animate={{ scale: [0.4, 2.8], opacity: [0.9, 0] }}
                    transition={{
                      duration: 1.4,
                      repeat: Infinity,
                      delay: i * 0.2,
                      ease: "easeOut",
                    }}
                  />
                ))}
              </>
            )}
          </div>

          <div className="mb-6 min-h-[60px] w-full max-w-sm">
            <AnimatePresence mode="wait">
              {isCasting && castPhase !== "done" && (
                <motion.p
                  key="casting"
                  animate={{ opacity: [0.25, 1, 0.25] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                  className="text-center text-sm tracking-[0.3em] text-[#c8e8f8]/80 sm:text-base"
                >
                  {castPhase === "summon" ? "万剑归宗，剑意汇聚……" : "剑气凝锋，春风作答……"}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {!isCasting && (
              <motion.div
                key="action-btn"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <motion.button
                  onClick={handleAsk}
                  className="ethereal-btn-primary"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  问问春风
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {state === "idle" && (
            <p className="absolute bottom-8 text-xs tracking-[0.2em] text-[#a8d8f0]/35">
              春风不语 · 即随本心
            </p>
          )}
        </div>
      )}

      {/* 全屏结果 */}
      <AnimatePresence>
        {state === "result" && answer !== null && (
          <motion.div
            key={`fullscreen-${resultKey}`}
            className="fixed inset-0 z-30 flex flex-col items-center justify-center overflow-hidden px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* 全屏背景光幕 */}
            <motion.div
              className="pointer-events-none absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              style={{
                background:
                  answer === "可"
                    ? "radial-gradient(ellipse 80% 70% at 50% 45%, rgba(255,232,192,0.12) 0%, transparent 60%), radial-gradient(ellipse 100% 100% at 50% 50%, rgba(12,24,36,0.4) 0%, rgba(12,24,36,0.85) 100%)"
                    : "radial-gradient(ellipse 80% 70% at 50% 45%, rgba(240,200,220,0.1) 0%, transparent 60%), radial-gradient(ellipse 100% 100% at 50% 50%, rgba(12,24,36,0.4) 0%, rgba(12,24,36,0.85) 100%)",
              }}
            />

            {/* 顶部标题 */}
            <motion.p
              className="absolute top-[10vh] text-sm tracking-[0.45em] text-[#a8d8f0]/60 sm:text-base"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              春风示下
            </motion.p>

            {/* 背景剑 */}
            <motion.div
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20"
              initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
              animate={{ opacity: 0.18, scale: 1.8, rotate: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Sword size={280} glow intense />
            </motion.div>

            {/* 核心结果 */}
            <motion.h2
              className={`relative font-black ${
                answer === "可"
                  ? "text-ethereal-gold text-[28vw] leading-none tracking-[0.15em] sm:text-[22vw] md:text-[18vw]"
                  : "text-ethereal-rose text-[22vw] leading-none tracking-[0.1em] sm:text-[18vw] md:text-[14vw]"
              }`}
              initial={{ opacity: 0, scale: 0.3, filter: "blur(12px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              {answer}
            </motion.h2>

            {/* 分隔线 */}
            <motion.div
              className="mt-8 h-px w-48 bg-gradient-to-r from-transparent via-[#ffe8c0]/40 to-transparent sm:w-64"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            />

            {/* 文案 */}
            <motion.p
              className="mt-10 max-w-lg text-center text-base leading-loose tracking-widest text-[#d8ecf8]/80 sm:text-xl sm:leading-loose"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.6 }}
            >
              「{quote}」
            </motion.p>

            {/* 底部按钮 */}
            <motion.div
              className="absolute bottom-[10vh]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <motion.button
                onClick={handleReset}
                className="ethereal-btn-ghost"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                再问春风
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
