"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FormEvent, useState } from "react";
import { SectionReveal } from "./section-reveal";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const reduceMotion = useReducedMotion();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="border-t border-[rgb(var(--line))] py-24 md:py-32">
      <div className="atc-container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <SectionReveal>
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-[rgb(var(--muted))]">
            Contact
          </p>
          <h2 className="mt-6 max-w-3xl text-5xl font-black uppercase leading-[0.88] tracking-[-0.04em] md:text-7xl">
            LET&apos;S BUILD BETTER SYSTEMS.
          </h2>
          <p className="mt-8 max-w-xl text-base leading-8 text-[rgb(var(--muted))]">
            Send the workflow, platform, or website you want to build. ATC will review the project fit, clarify the system requirements, and respond with the next practical step.
          </p>
          <div className="mt-10 grid border-y border-[rgb(var(--line))] text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[rgb(var(--muted))] sm:grid-cols-3">
            {["Project Fit Review", "System Scope", "Build Direction"].map((item, index) => (
              <span
                key={item}
                className={`py-4 ${index > 0 ? "border-t border-[rgb(var(--line))] sm:border-l sm:border-t-0 sm:pl-5" : ""}`}
              >
                {item}
              </span>
            ))}
          </div>
        </SectionReveal>
        <SectionReveal delay={0.12}>
          <form onSubmit={handleSubmit} className="grid gap-5" aria-label="Project inquiry form">
            <Field label="Name" name="name" type="text" />
            <Field label="Email" name="email" type="email" />
            <Field label="Project Type" name="projectType" type="text" />
            <label className="group grid gap-3">
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))] transition-transform duration-300 group-focus-within:translate-x-2 group-focus-within:text-[rgb(var(--foreground))]">
                Message
              </span>
              <span className="relative block">
                <textarea
                  name="message"
                  required
                  rows={6}
                  className="focus-ring peer w-full resize-none border border-[rgb(var(--line))] bg-transparent px-4 py-4 text-base outline-none transition-colors duration-300 focus:border-[rgb(var(--foreground))]"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[rgb(var(--foreground))] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] peer-focus:scale-x-100" />
              </span>
            </label>
            <button
              type="submit"
              className="focus-ring group relative mt-2 overflow-hidden border border-[rgb(var(--foreground))] px-6 py-4 text-sm font-semibold uppercase tracking-[0.24em] text-[rgb(var(--inverse))] transition-colors duration-300 hover:text-[rgb(var(--foreground))]"
            >
              <span className="absolute inset-0 bg-[rgb(var(--foreground))] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full" />
              <span className="relative">Submit</span>
            </button>
            <AnimatePresence>
              {submitted && (
                <motion.p
                  className="border-l border-[rgb(var(--foreground))] pl-4 text-sm text-[rgb(var(--muted))]"
                  initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                  animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, x: -12 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                  Thank you. ATC Systems & Solutions will review your project details.
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </SectionReveal>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type
}: {
  label: string;
  name: string;
  type: string;
}) {
  return (
    <label className="group grid gap-3">
      <span className="text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-[rgb(var(--muted))] transition-transform duration-300 group-focus-within:translate-x-2 group-focus-within:text-[rgb(var(--foreground))]">
        {label}
      </span>
      <span className="relative block">
        <input
          name={name}
          type={type}
          required
          className="focus-ring peer w-full border border-[rgb(var(--line))] bg-transparent px-4 py-4 text-base outline-none transition-colors duration-300 focus:border-[rgb(var(--foreground))]"
        />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[rgb(var(--foreground))] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] peer-focus:scale-x-100" />
      </span>
    </label>
  );
}
