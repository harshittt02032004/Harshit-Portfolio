"use client";

import { motion } from "framer-motion";
import type { CSSProperties } from "react";
import { ease } from "./ui";

const STEP = 1.1; // seconds each node stays "active"

/** Animated workflow diagram: numbered nodes joined by connectors with a travelling pulse. */
export function Flow({
  steps,
  direction = "vertical",
  highlight,
}: {
  steps: string[];
  direction?: "vertical" | "horizontal";
  /** Index of a node to emphasise (e.g. the automation step). */
  highlight?: number;
}) {
  const horizontal = direction === "horizontal";
  const cycle = `${steps.length * STEP}s`;

  return (
    <motion.ol
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
      className={horizontal ? "flex flex-col lg:flex-row lg:items-stretch" : "flex flex-col"}
    >
      {steps.map((label, i) => (
        <motion.li
          key={label}
          variants={{
            hidden: { opacity: 0, y: 14 },
            show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
          }}
          className={horizontal ? "flex flex-col lg:flex-1 lg:flex-row lg:items-center" : "flex flex-col"}
        >
          <div
            style={{ "--cycle": cycle, "--delay": `${i * STEP}s` } as CSSProperties}
            className={`flow-node flex items-center gap-3 rounded-2xl border border-white/[0.08] px-4 py-3 ${
              horizontal ? "lg:h-full lg:flex-1 lg:flex-col lg:items-start lg:gap-2 lg:py-4" : ""
            } ${highlight === i ? "bg-gradient-to-r from-blue/20 to-violet/15" : "bg-white/[0.03]"}`}
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/[0.07] font-display text-[0.7rem] font-semibold text-cyan">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="text-sm font-medium leading-snug text-ink/90">{label}</span>
          </div>
          {i < steps.length - 1 && (
            <>
              <span
                aria-hidden
                style={{ "--delay": `${i * 0.35}s` } as CSSProperties}
                className={`flow-line is-y ml-[1.6rem] h-5 w-px ${horizontal ? "lg:hidden" : ""}`}
              />
              {horizontal && (
                <span
                  aria-hidden
                  style={{ "--delay": `${i * 0.35}s` } as CSSProperties}
                  className="flow-line is-x hidden h-px w-5 shrink-0 lg:block xl:w-8"
                />
              )}
            </>
          )}
        </motion.li>
      ))}
    </motion.ol>
  );
}
