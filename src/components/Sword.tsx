"use client";

import { motion } from "framer-motion";
import { useId } from "react";

interface SwordProps {
  className?: string;
  size?: number;
  glow?: boolean;
  intense?: boolean;
  animate?: boolean;
}

export function Sword({
  className = "",
  size = 120,
  glow = true,
  intense = false,
  animate = false,
}: SwordProps) {
  const uid = useId().replace(/:/g, "");
  const h = size;
  const w = size * 0.14;

  const Wrapper = animate ? motion.svg : "svg";
  const wrapperProps = animate
    ? {
        initial: { opacity: 0, scale: 0.2, filter: "blur(8px)" },
        animate: { opacity: 1, scale: 1, filter: "blur(0px)" },
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
      }
    : {};

  const glowFilter = intense ? "url(#swordGlowIntense)" : "url(#swordGlow)";

  return (
    <Wrapper
      viewBox="0 0 40 200"
      width={w}
      height={h}
      className={`${glow ? "animate-glow-pulse" : ""} ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ overflow: "visible" }}
      {...wrapperProps}
    >
      <defs>
        <linearGradient id={`blade-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6b4f2a" />
          <stop offset="15%" stopColor="#c4a060" />
          <stop offset="35%" stopColor="#f0e6c8" />
          <stop offset="50%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#f0e6c8" />
          <stop offset="85%" stopColor="#c4a060" />
          <stop offset="100%" stopColor="#6b4f2a" />
        </linearGradient>
        <linearGradient id={`bladeEdge-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fffef5" />
          <stop offset="40%" stopColor="#e8d5a0" />
          <stop offset="100%" stopColor="#a08050" />
        </linearGradient>
        <linearGradient id={`hilt-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3d2010" />
          <stop offset="50%" stopColor="#6b3a1a" />
          <stop offset="100%" stopColor="#3d2010" />
        </linearGradient>
        <linearGradient id={`guard-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8b6914" />
          <stop offset="50%" stopColor="#f5d878" />
          <stop offset="100%" stopColor="#8b6914" />
        </linearGradient>
        <filter id="swordGlow" x="-50%" y="-10%" width="200%" height="120%">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="swordGlowIntense" x="-80%" y="-20%" width="260%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feGaussianBlur stdDeviation="6" result="blur2" />
          <feMerge>
            <feMergeNode in="blur2" />
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <clipPath id={`clip-${uid}`}>
          <path d="M20 4 L24 18 L22 130 L20 134 L18 130 L16 18 Z" />
        </clipPath>
      </defs>

      <g filter={glow ? glowFilter : undefined}>
        {/* 剑气外晕 */}
        {intense && (
          <ellipse
            cx="20"
            cy="70"
            rx="14"
            ry="60"
            fill="rgba(232,168,76,0.12)"
            className="sword-qi-aura"
          />
        )}

        {/* 剑刃主体 */}
        <path
          d="M20 2 L23.5 16 L22.5 128 L20 132 L17.5 128 L16.5 16 Z"
          fill={`url(#blade-${uid})`}
        />

        {/* 剑脊高光 */}
        <path
          d="M20 6 L21 16 L20.5 128 L20 130 L19.5 128 L19 16 Z"
          fill={`url(#bladeEdge-${uid})`}
          opacity="0.7"
        />

        {/* 血槽 */}
        <path
          d="M20 22 L20.8 40 L20.5 110 L20 115 L19.5 110 L19.2 40 Z"
          fill="rgba(30,20,10,0.25)"
        />

        {/* 刃口反光 */}
        <path
          d="M16.8 20 L17.2 120"
          stroke="rgba(255,255,255,0.35)"
          strokeWidth="0.4"
          clipPath={`url(#clip-${uid})`}
        />
        <path
          d="M23.2 20 L22.8 120"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="0.3"
          clipPath={`url(#clip-${uid})`}
        />

        {/* 剑格 */}
        <rect x="10" y="130" width="20" height="3.5" rx="1" fill={`url(#guard-${uid})`} />
        <rect x="17" y="127" width="6" height="9" rx="1" fill={`url(#guard-${uid})`} />

        {/* 缠柄 */}
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={i}
            x1="17"
            y1={136 + i * 3.2}
            x2="23"
            y2={137.5 + i * 3.2}
            stroke={`url(#hilt-${uid})`}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        ))}

        {/* 剑首 */}
        <circle cx="20" cy="164" r="3.5" fill={`url(#guard-${uid})`} />
        <circle cx="20" cy="164" r="1.5" fill="#f5d878" />

        {/* 剑穗 */}
        <motion.path
          d="M20 167 Q26 175 24 188 Q22 182 20 167"
          fill="none"
          stroke="#c0392b"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.9"
          animate={{
            d: [
              "M20 167 Q26 175 24 188 Q22 182 20 167",
              "M20 167 Q14 176 16 190 Q18 183 20 167",
              "M20 167 Q26 175 24 188 Q22 182 20 167",
            ],
          }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M20 167 Q24 178 22 192"
          fill="none"
          stroke="#e8a84c"
          strokeWidth="0.6"
          strokeLinecap="round"
          opacity="0.6"
          animate={{
            d: [
              "M20 167 Q24 178 22 192",
              "M20 167 Q16 179 18 193",
              "M20 167 Q24 178 22 192",
            ],
          }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
      </g>
    </Wrapper>
  );
}
