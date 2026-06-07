"use client";

import { motion, useReducedMotion } from "framer-motion";

const columns = ["left-[9%]", "left-[25%]", "left-[41%]", "left-[57%]", "left-[73%]", "left-[89%]"];

const blocks = [
  "left-[8%] top-[24%] h-16 w-36",
  "left-[22%] top-[58%] h-24 w-20",
  "left-[40%] top-[18%] h-20 w-44",
  "left-[56%] top-[64%] h-16 w-52",
  "left-[76%] top-[30%] h-32 w-24"
];

export function CrmShowcaseBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden atc-grid" aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(var(--soft)/0.7),rgb(var(--background)/0.78)_45%,rgb(var(--background))_96%)]" />
      <div className="absolute inset-x-0 top-0 h-80 border-b border-[rgb(var(--line)/0.72)] bg-[repeating-linear-gradient(90deg,rgb(var(--foreground)/0.036)_0_1px,transparent_1px_84px)]" />
      {columns.map((left, index) => (
        <motion.span
          key={left}
          className={`absolute top-0 h-full w-px bg-[rgb(var(--foreground)/0.14)] ${left}`}
          animate={
            reduceMotion
              ? undefined
              : {
                  opacity: [0.06, 0.2, 0.08],
                  scaleY: [0.78, 1, 0.88]
                }
          }
          transition={{ duration: 14 + index * 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "top" }}
        />
      ))}
      {blocks.map((className, index) => (
        <motion.span
          key={className}
          className={`absolute border border-[rgb(var(--foreground)/0.13)] bg-[rgb(var(--background)/0.36)] ${className}`}
          animate={
            reduceMotion
              ? undefined
              : {
                  x: [0, index % 2 === 0 ? 12 : -12, 0],
                  opacity: [0.26, 0.5, 0.28]
                }
          }
          transition={{ duration: 15 + index * 2, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <motion.span
        className="absolute left-0 top-[22%] h-px w-full bg-[linear-gradient(to_right,transparent,rgb(var(--foreground)/0.3),transparent)]"
        initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }}
        animate={reduceMotion ? undefined : { scaleX: [0, 1, 1], opacity: [0, 0.44, 0.15] }}
        transition={{ duration: 2.2, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left" }}
      />
    </div>
  );
}
