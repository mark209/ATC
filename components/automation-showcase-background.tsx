"use client";

import { motion, useReducedMotion } from "framer-motion";

const lanes = ["left-[10%]", "left-[27%]", "left-[44%]", "left-[61%]", "left-[78%]"];

const processors = [
  "left-[8%] top-[22%] h-16 w-40",
  "left-[24%] top-[54%] h-20 w-24",
  "left-[42%] top-[16%] h-24 w-52",
  "left-[64%] top-[60%] h-14 w-44",
  "left-[82%] top-[28%] h-32 w-20"
];

export function AutomationShowcaseBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden atc-grid" aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(var(--soft)/0.7),rgb(var(--background)/0.78)_45%,rgb(var(--background))_96%)]" />
      <div className="absolute inset-x-0 top-0 h-80 border-b border-[rgb(var(--line)/0.72)] bg-[repeating-linear-gradient(90deg,rgb(var(--foreground)/0.038)_0_1px,transparent_1px_80px)]" />
      {lanes.map((left, index) => (
        <motion.span
          key={left}
          className={`absolute top-0 h-full w-px bg-[rgb(var(--foreground)/0.16)] ${left}`}
          animate={
            reduceMotion
              ? undefined
              : {
                  opacity: [0.06, 0.22, 0.08],
                  scaleY: [0.76, 1, 0.9]
                }
          }
          transition={{ duration: 14 + index * 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "top" }}
        />
      ))}
      {processors.map((className, index) => (
        <motion.span
          key={className}
          className={`absolute border border-[rgb(var(--foreground)/0.13)] bg-[rgb(var(--background)/0.36)] ${className}`}
          animate={
            reduceMotion
              ? undefined
              : {
                  x: [0, index % 2 === 0 ? 14 : -12, 0],
                  opacity: [0.28, 0.52, 0.3]
                }
          }
          transition={{ duration: 15 + index * 2, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <motion.span
        className="absolute left-0 top-[24%] h-px w-full bg-[linear-gradient(to_right,transparent,rgb(var(--foreground)/0.32),transparent)]"
        initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }}
        animate={reduceMotion ? undefined : { scaleX: [0, 1, 1], opacity: [0, 0.48, 0.16] }}
        transition={{ duration: 2.2, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left" }}
      />
      <motion.span
        className="absolute left-0 top-[66%] h-px w-full bg-[linear-gradient(to_right,transparent,rgb(var(--foreground)/0.2),transparent)]"
        animate={reduceMotion ? undefined : { opacity: [0.08, 0.24, 0.08] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
