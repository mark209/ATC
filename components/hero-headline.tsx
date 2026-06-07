"use client";

import { motion, useReducedMotion } from "framer-motion";

const lines = ["ENGINEERED SYSTEMS.", "BUILT FOR SCALE."];

export function HeroHeadline() {
  const reduceMotion = useReducedMotion();

  return (
    <h1 className="max-w-4xl text-6xl font-black uppercase leading-[0.86] tracking-[-0.055em] md:text-8xl lg:text-[7.8rem]">
      {lines.map((line, index) => (
        <span key={line} className="block overflow-hidden pb-1">
          <motion.span
            className="block"
            initial={false}
            animate={reduceMotion ? undefined : { y: 0, opacity: 1 }}
            transition={{
              duration: 0.92,
              delay: 0.12 + index * 0.16,
              ease: [0.22, 1, 0.36, 1]
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
