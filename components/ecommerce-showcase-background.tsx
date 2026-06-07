"use client";

import { motion, useReducedMotion } from "framer-motion";

const columns = ["left-[9%]", "left-[27%]", "left-[46%]", "left-[68%]", "left-[88%]"];

const frames = [
  "left-[7%] top-[24%] h-20 w-44",
  "left-[23%] top-[62%] h-28 w-20",
  "left-[43%] top-[15%] h-24 w-56",
  "left-[62%] top-[54%] h-16 w-48",
  "left-[80%] top-[22%] h-36 w-24"
];

export function EcommerceShowcaseBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden atc-grid" aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(var(--soft)/0.7),rgb(var(--background)/0.78)_44%,rgb(var(--background))_96%)]" />
      <div className="absolute inset-x-0 top-0 h-80 border-b border-[rgb(var(--line)/0.72)] bg-[repeating-linear-gradient(90deg,rgb(var(--foreground)/0.035)_0_1px,transparent_1px_88px)]" />
      {columns.map((left, index) => (
        <motion.span
          key={left}
          className={`absolute top-0 h-full w-px bg-[rgb(var(--foreground)/0.14)] ${left}`}
          animate={
            reduceMotion
              ? undefined
              : {
                  opacity: [0.05, 0.2, 0.08],
                  scaleY: [0.74, 1, 0.86]
                }
          }
          transition={{ duration: 14 + index * 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "top" }}
        />
      ))}
      {frames.map((className, index) => (
        <motion.span
          key={className}
          className={`absolute border border-[rgb(var(--foreground)/0.13)] bg-[rgb(var(--background)/0.36)] ${className}`}
          animate={
            reduceMotion
              ? undefined
              : {
                  x: [0, index % 2 === 0 ? 12 : -10, 0],
                  opacity: [0.24, 0.48, 0.26]
                }
          }
          transition={{ duration: 15 + index * 2, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <motion.span
        className="absolute left-0 top-[30%] h-px w-full bg-[linear-gradient(to_right,transparent,rgb(var(--foreground)/0.3),transparent)]"
        initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }}
        animate={reduceMotion ? undefined : { scaleX: [0, 1, 1], opacity: [0, 0.44, 0.14] }}
        transition={{ duration: 2.2, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left" }}
      />
      <motion.div
        className="absolute right-[5%] top-[11%] h-[560px] w-[42%] border-l border-r border-[rgb(var(--foreground)/0.1)] opacity-70"
        animate={reduceMotion ? undefined : { opacity: [0.42, 0.76, 0.42] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
