"use client";

import { motion, useReducedMotion } from "framer-motion";

const rails = [
  "left-[8%] top-[16%] h-[42%]",
  "left-[24%] top-[30%] h-[50%]",
  "left-[48%] top-[10%] h-[62%]",
  "left-[72%] top-[24%] h-[48%]",
  "left-[90%] top-[12%] h-[66%]"
];

const nodes = [
  "left-[10%] top-[22%] h-16 w-36",
  "left-[28%] top-[58%] h-24 w-16",
  "left-[52%] top-[18%] h-20 w-44",
  "left-[68%] top-[62%] h-14 w-32",
  "left-[82%] top-[36%] h-28 w-20"
];

export function LmsShowcaseBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden atc-grid" aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(var(--soft)/0.72),rgb(var(--background)/0.74)_42%,rgb(var(--background))_96%)]" />
      <div className="absolute inset-x-0 top-0 h-72 border-b border-[rgb(var(--line)/0.7)] bg-[repeating-linear-gradient(90deg,rgb(var(--foreground)/0.04)_0_1px,transparent_1px_86px)]" />
      <motion.span
        className="absolute left-0 top-[18%] h-px w-full bg-[linear-gradient(to_right,transparent,rgb(var(--foreground)/0.26),transparent)]"
        initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }}
        animate={reduceMotion ? undefined : { scaleX: [0, 1, 1], opacity: [0, 0.48, 0.16] }}
        transition={{ duration: 2.2, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left" }}
      />
      {rails.map((className, index) => (
        <motion.span
          key={className}
          className={`absolute w-px bg-[rgb(var(--foreground)/0.18)] ${className}`}
          animate={
            reduceMotion
              ? undefined
              : {
                  scaleY: [0.72, 1, 0.86, 1],
                  opacity: [0.08, 0.22, 0.12]
                }
          }
          transition={{
            duration: 13 + index * 2,
            delay: index * 0.2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{ transformOrigin: "top" }}
        />
      ))}
      {nodes.map((className, index) => (
        <motion.span
          key={className}
          className={`absolute border border-[rgb(var(--foreground)/0.13)] bg-[rgb(var(--background)/0.35)] ${className}`}
          animate={
            reduceMotion
              ? undefined
              : {
                  x: [0, index % 2 === 0 ? 14 : -10, 0],
                  opacity: [0.3, 0.5, 0.26]
                }
          }
          transition={{
            duration: 16 + index * 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}
      <motion.div
        className="absolute right-[3%] top-[12%] h-[560px] w-[44%] border-l border-r border-[rgb(var(--foreground)/0.1)] opacity-70"
        animate={reduceMotion ? undefined : { opacity: [0.45, 0.78, 0.45] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
