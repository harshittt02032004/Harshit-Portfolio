"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useId, useState, type CSSProperties, type PointerEvent } from "react";

const H = "M17 20v24M17 32h13M30 20v24";
const P = "M38 44V20h6a7 7 0 0 1 0 14h-6";

/**
 * Interactive HP monogram.
 * – draws itself on load, and again on every hover, tap or click (with a ripple)
 * – tilts in 3D toward the pointer and is pulled slightly toward it (magnetic)
 * – a highlight follows the pointer; the gradient ring keeps turning and speeds up on hover
 */
export function Logo({ size = 44 }: { size?: number }) {
  const id = useId();
  const [replay, setReplay] = useState(0);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 200, damping: 14, mass: 0.5 };
  const rotateY = useSpring(useTransform(px, [0, 1], [-32, 32]), spring);
  const rotateX = useSpring(useTransform(py, [0, 1], [32, -32]), spring);
  const x = useSpring(useTransform(px, [0, 1], [-size * 0.14, size * 0.14]), spring);
  const y = useSpring(useTransform(py, [0, 1], [-size * 0.14, size * 0.14]), spring);
  const shineX = useTransform(px, [0, 1], ["0%", "100%"]);
  const shineY = useTransform(py, [0, 1], ["0%", "100%"]);

  const onMove = (e: PointerEvent<HTMLSpanElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)));
    py.set(Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)));
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };
  const play = () => setReplay((n) => n + 1);

  const draw = (delay: number) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: {
      pathLength: { duration: 0.9, delay, ease: [0.65, 0, 0.35, 1] as const },
      opacity: { duration: 0.15, delay },
    },
  });

  return (
    <motion.span
      data-cursor
      onPointerMove={onMove}
      onPointerLeave={reset}
      onPointerEnter={play}
      onPointerDown={play}
      whileHover={{ scale: 1.14 }}
      whileTap={{ scale: 0.9 }}
      style={{ width: size, height: size, x, y, rotateX, rotateY, transformPerspective: 500 }}
      className="logo-ring group/logo relative inline-flex shrink-0 rounded-[28%] p-[1.5px]"
    >
      {/* glow */}
      <span
        aria-hidden
        className="logo-ring absolute inset-0 rounded-[28%] opacity-30 blur-md transition-opacity duration-500 group-hover/logo:opacity-90"
      />
      {/* ripple on every hover / tap */}
      {replay > 0 && (
        <motion.span
          key={replay}
          aria-hidden
          className="absolute inset-0 rounded-[28%] border border-cyan"
          initial={{ scale: 1, opacity: 0.9 }}
          animate={{ scale: 2.1, opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      )}
      <span className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[26%] bg-bg">
        <motion.span
          aria-hidden
          style={{ left: shineX, top: shineY }}
          className="absolute h-[150%] w-[150%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(120,170,255,0.45),transparent_60%)] opacity-0 transition-opacity duration-300 group-hover/logo:opacity-100"
        />
        <svg
          viewBox="12 14 42 36"
          className="relative h-[62%] w-[62%]"
          fill="none"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#4d94ff" />
              <stop offset="0.6" stopColor="#a78bfa" />
              <stop offset="1" stopColor="#5fe0f2" />
            </linearGradient>
          </defs>
          <motion.path key={`h${replay}`} d={H} stroke="#f5f7fb" {...draw(0)} />
          <motion.path key={`p${replay}`} d={P} stroke={`url(#${id})`} {...draw(0.25)} />
        </svg>
      </span>
    </motion.span>
  );
}

/** "HARSHIT PANDEY" wordmark whose letters ripple and light up when the parent `.group/brand` is hovered. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`wordmark font-display text-sm font-semibold tracking-[0.2em] ${className}`} aria-label="Harshit Pandey">
      {"HARSHIT PANDEY".split("").map((ch, i) => (
        <span key={i} aria-hidden style={{ "--i": i } as CSSProperties}>
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}
