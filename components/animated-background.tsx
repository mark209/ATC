"use client";

import { motion, useReducedMotion } from "framer-motion";

const bars = [
  { left: "6%", height: "32%", top: "18%", delay: 0 },
  { left: "17%", height: "48%", top: "8%", delay: 0.4 },
  { left: "28%", height: "24%", top: "38%", delay: 0.2 },
  { left: "43%", height: "58%", top: "16%", delay: 0.8 },
  { left: "61%", height: "34%", top: "28%", delay: 0.1 },
  { left: "76%", height: "50%", top: "10%", delay: 0.6 },
  { left: "90%", height: "28%", top: "34%", delay: 0.3 }
];

const rearBars = [
  { left: "11%", height: "78%", top: "6%" },
  { left: "31%", height: "62%", top: "22%" },
  { left: "52%", height: "84%", top: "0%" },
  { left: "83%", height: "68%", top: "18%" }
];

const blocks = [
  "left-[12%] top-[68%] h-12 w-28",
  "left-[35%] top-[76%] h-20 w-12",
  "left-[56%] top-[62%] h-10 w-36",
  "left-[72%] top-[72%] h-28 w-14"
];

export function AnimatedBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden atc-grid" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgb(var(--foreground)/0.05),transparent_28%),linear-gradient(to_bottom,rgb(var(--background)/0),rgb(var(--background))_92%)]" />
      <motion.span
        className="absolute top-0 h-full w-px bg-[linear-gradient(to_bottom,transparent,rgb(var(--foreground)/0.22),transparent)]"
        initial={reduceMotion ? false : { x: "-8vw", opacity: 0 }}
        animate={reduceMotion ? undefined : { x: ["-8vw", "108vw"], opacity: [0, 0.45, 0] }}
        transition={{ duration: 3.2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="absolute inset-y-0 right-0 w-full opacity-70 md:w-7/12">
        {rearBars.map((bar, index) => (
          <motion.span
            key={`${bar.left}-${bar.height}`}
            className="absolute w-[2px] origin-center bg-[rgb(var(--foreground))]"
            style={{
              left: bar.left,
              top: bar.top,
              height: bar.height,
              opacity: 0.045
            }}
            animate={
              reduceMotion
                ? undefined
                : {
                    scaleY: [1, 0.86, 1.12, 1],
                    opacity: [0.035, 0.07, 0.045]
                  }
            }
            transition={{
              duration: 24 + index * 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
        {bars.map((bar, index) => (
          <motion.span
            key={bar.left}
            className="absolute w-px origin-center bg-[rgb(var(--foreground))]"
            style={{
              left: bar.left,
              top: bar.top,
              height: bar.height,
              opacity: 0.13
            }}
            animate={
              reduceMotion
                ? undefined
                : {
                    scaleY: [1, 1.18, 0.94, 1],
                    x: [0, index % 2 === 0 ? 10 : -10, 0]
                  }
            }
            transition={{
              duration: 14 + index,
              delay: bar.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
        {blocks.map((className, index) => (
          <motion.span
            key={className}
            className={`absolute border border-[rgb(var(--foreground)/0.14)] bg-[rgb(var(--foreground)/0.035)] ${className}`}
            animate={
              reduceMotion
                ? undefined
                : {
                    x: [0, index % 2 === 0 ? 18 : -14, 0],
                    scaleX: [1, 1.08, 0.96, 1],
                    opacity: [0.28, 0.42, 0.24, 0.28]
                  }
            }
            transition={{
              duration: 18 + index * 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
        <motion.div
          className="absolute right-[4%] top-[18%] grid h-64 w-44 grid-cols-6 gap-2 opacity-30"
          animate={
            reduceMotion
              ? undefined
              : {
                  y: [0, 16, 0],
                  opacity: [0.18, 0.34, 0.18]
                }
          }
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        >
          {Array.from({ length: 18 }).map((_, index) => (
            <span
              key={index}
              className={`border border-[rgb(var(--foreground)/0.14)] ${
                index % 3 === 0 ? "row-span-2" : ""
              }`}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
