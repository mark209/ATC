"use client";

import { motion, useReducedMotion } from "framer-motion";

const modules = [
  "left-[2%] top-[28%] h-[30%] w-[9%]",
  "left-[17%] top-[13%] h-[63%] w-[13%]",
  "left-[37%] top-[4%] h-[43%] w-[14%]",
  "left-[37%] top-[56%] h-[40%] w-[14%]",
  "left-[58%] top-[23%] h-[54%] w-[12%]",
  "left-[76%] top-[33%] h-[28%] w-[10%]"
];

export function ModularSymbol() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative aspect-square w-full max-w-[460px]" aria-hidden="true">
      <motion.div
        className="absolute inset-0 border border-[rgb(var(--line))]"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.div
        className="absolute inset-8 border border-[rgb(var(--foreground)/0.12)]"
        initial={reduceMotion ? false : { opacity: 0, scaleX: 0 }}
        animate={reduceMotion ? undefined : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 1.05, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
      />
      {modules.map((className, index) => (
        <motion.span
          key={className}
          className={`absolute bg-[rgb(var(--foreground))] ${className}`}
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  y: index % 2 === 0 ? 34 : -34,
                  scaleY: 0.32
                }
          }
          animate={
            reduceMotion
              ? { opacity: 1 }
              : {
                  opacity: [0.82, 1, 0.78, 0.82],
                  y: [0, index % 2 === 0 ? -8 : 8, 0],
                  scaleY: [1, 1.04, 0.98, 1]
                }
          }
          transition={{
            duration: 12 + index,
            delay: index * 0.18,
            repeat: Infinity,
            repeatDelay: 0.6,
            ease: "easeInOut"
          }}
        />
      ))}
      <motion.span
        className="absolute left-[9%] top-1/2 h-px w-[82%] bg-[rgb(var(--foreground)/0.24)]"
        initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }}
        animate={reduceMotion ? undefined : { scaleX: [0, 1, 1], opacity: [0, 0.7, 0.18] }}
        transition={{ duration: 1.8, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left" }}
      />
      <motion.span
        className="absolute left-[50%] top-[36%] h-[19%] w-[19%] -translate-x-1/2 rotate-45 border border-[rgb(var(--foreground)/0.4)]"
        animate={reduceMotion ? undefined : { rotate: [45, 45, 135, 135, 45] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
