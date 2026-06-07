"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform
} from "framer-motion";
import { useEffect, useRef } from "react";

type MetricValueProps = {
  kind: "percent" | "records" | "reliability";
};

export function MetricValue({ kind }: MetricValueProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const value = useMotionValue(0);
  const percentText = useTransform(value, (latest) => `${Math.round(latest)}%+`);
  const recordsText = useTransform(value, (latest) => `${Math.round(latest)}+`);

  useEffect(() => {
    if (!inView || reduceMotion) {
      return;
    }

    const controls = animate(value, kind === "records" ? 3000 : 80, {
      duration: kind === "records" ? 1.35 : 1.05,
      ease: [0.22, 1, 0.36, 1]
    });

    return () => controls.stop();
  }, [inView, kind, reduceMotion, value]);

  if (kind === "reliability") {
    return (
      <p
        ref={ref}
        className="mt-8 flex text-6xl font-black tracking-[-0.06em] md:text-7xl"
        aria-label="24/7"
      >
        {"24/7".split("").map((character, index) => (
          <motion.span
            key={`${character}-${index}`}
            initial={reduceMotion ? false : { y: 28, opacity: 0 }}
            whileInView={reduceMotion ? undefined : { y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.65 }}
            transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            {character}
          </motion.span>
        ))}
      </p>
    );
  }

  return (
    <motion.p
      ref={ref}
      className="mt-8 text-6xl font-black tracking-[-0.06em] md:text-7xl"
    >
      {reduceMotion ? (kind === "records" ? "3000+" : "80%+") : kind === "records" ? recordsText : percentText}
    </motion.p>
  );
}
