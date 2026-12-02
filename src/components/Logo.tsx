"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useId, useState, type PointerEvent } from "react";

const H = "M17 20v24M17 32h13M30 20v24";
const P = "M38 44V20h6a7 7 0 0 1 0 14h-6";

/**
 * Interactive HP monogram.
 * – draws itself on load, and again each time the pointer enters
 * – tilts in 3D toward the pointer, with a highlight that follows it
 * – the gradient ring keeps turning and speeds up on hover
 */
export function Logo({ size = 40 }: { size?: number }) {
  const id = useId();
  const [replay, setReplay] = useState(0);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 220, damping: 16, mass: 0.5 };
  const rotateY = useSpring(useTransform(px, [0, 1], [-26, 26]), spring);
  const rotateX = useSpring(useTransform(py, [0, 1], [26, -26]), spring);
  const shineX = useTransform(px, [0, 1], ["0%", "100%"]);
  const shineY = useTransform(py, [0, 1], ["0%", "100%"]);

  const onMove = (e: PointerEvent<HTMLSpanElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };

  const draw = (delay: number) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { pathLength: { duration: 0.9, delay, ease: [0.65, 0, 0.35, 1] as const }, opacity: { duration: 0.15, delay } },
  });

  return (
    <motion.span
      data-cursor
      onPointerMove={onMove}
      onPointerLeave={reset}
      onPointerEnter={() => setReplay((n) => n + 1)}
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.92 }}
      style={{ width: size, height: size, rotateX, rotateY, transformPerspective: 500 }}
      className="logo-ring group/logo relative inline-flex shrink-0 rounded-[28%] p-[1.5px]"
    >
      <span
        aria-hidden
        className="logo-ring absolute inset-0 rounded-[28%] opacity-0 blur-md transition-opacity duration-500 group-hover/logo:opacity-80"
      />
      <span className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[26%] bg-bg">
        <motion.span
          aria-hidden
          style={{ left: shineX, top: shineY }}
          className="absolute h-[140%] w-[140%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(120,170,255,0.35),transparent_60%)] opacity-0 transition-opacity duration-300 group-hover/logo:opacity-100"
        />
        <svg viewBox="12 14 42 36" className="relative h-[62%] w-[62%]" fill="none" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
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
