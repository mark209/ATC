"use client";

import { motion, useReducedMotion } from "framer-motion";

const frames = [
  "left-[7%] top-[18%] h-24 w-44",
  "left-[22%] top-[58%] h-16 w-56",
  "left-[48%] top-[12%] h-36 w-24",
  "left-[66%] top-[50%] h-20 w-48",
  "left-[84%] top-[24%] h-44 w-20"
];

const verticals = ["left-[14%]", "left-[36%]", "left-[58%]", "left-[79%]"];

export function WebsiteShowcaseBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden atc-grid" aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(var(--soft)/0.68),rgb(var(--background)/0.78)_44%,rgb(var(--background))_96%)]" />
      <div className="absolute inset-x-0 top-0 h-80 border-b border-[rgb(var(--line)/0.72)] bg-[repeating-linear-gradient(90deg,rgb(var(--foreground)/0.035)_0_1px,transparent_1px_92px)]" />
      {verticals.map((left, index) => (
        <motion.span
          key={left}
          className={`absolute top-0 h-full w-px bg-[rgb(var(--foreground)/0.15)] ${left}`}
          animate={
            reduceMotion
              ? undefined
              : {
                  opacity: [0.06, 0.2, 0.08],
                  scaleY: [0.8, 1, 0.88]
                }
          }
          transition={{ duration: 15 + index * 2, repeat: Infinity, ease: "easeInOut" }}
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
                  x: [0, index % 2 === 0 ? 12 : -14, 0],
                  opacity: [0.26, 0.48, 0.28]
                }
          }
          transition={{ duration: 16 + index * 2, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <motion.span
        className="absolute left-0 top-[26%] h-px w-full bg-[linear-gradient(to_right,transparent,rgb(var(--foreground)/0.3),transparent)]"
        initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }}
        animate={reduceMotion ? undefined : { scaleX: [0, 1, 1], opacity: [0, 0.42, 0.14] }}
        transition={{ duration: 2.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left" }}
      />
    </div>
  );
}
