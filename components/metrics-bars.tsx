"use client";

import { motion, useReducedMotion } from "framer-motion";

type MetricsBarsProps = {
  values: number[];
};

export function MetricsBars({ values }: MetricsBarsProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex h-36 items-end gap-3" aria-hidden="true">
      {values.map((value, index) => (
        <motion.span
          key={`${value}-${index}`}
          className="w-full bg-[rgb(var(--foreground))]"
          initial={reduceMotion ? false : { scaleY: 0.18, opacity: 0.24 }}
          whileInView={reduceMotion ? undefined : { scaleY: value / 100, opacity: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.9, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
          style={{ height: "100%", transformOrigin: "bottom" }}
        />
      ))}
    </div>
  );
}
