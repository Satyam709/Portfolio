"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useSpring } from "motion/react";
import { journey } from "@/data/portfolio";
import { EASE, SectionLabel, WordReveal } from "./motion";

function Stop({ item, index }: { item: (typeof journey)[number]; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  // a stop lights up once the filling line reaches the middle of the screen
  const lit = useInView(ref, { margin: "0px 0px -50% 0px" });
  return (
    <li ref={ref} className="relative pb-14 pl-12 last:pb-0 sm:pl-16">
      <motion.span
        aria-hidden
        className="absolute left-[7px] top-1.5 h-[18px] w-[18px] rounded-full border-2 sm:left-[15px]"
        animate={{
          borderColor: lit ? "#00ffa3" : "rgba(255,255,255,.2)",
          backgroundColor: lit ? "#07070b" : "#0e0e15",
          boxShadow: lit ? "0 0 0 6px rgba(0,255,163,.12), 0 0 24px rgba(0,255,163,.5)" : "0 0 0 0 rgba(0,0,0,0)",
        }}
        transition={{ duration: 0.5 }}
      />
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-15% 0px" }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.05 }}
      >
        <p className="font-mono text-sm text-mint">{item.date}</p>
        <h3 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
          {item.title}
          {"highlight" in item && item.highlight && (
            <span className="ml-3 inline-block -translate-y-1 rounded-md bg-gradient-to-r from-violet to-mint px-2 py-0.5 align-middle font-sans text-xs font-semibold text-bg">
              latest
            </span>
          )}
        </h3>
        <p className="mt-1 text-violet-soft">{item.org}</p>
        <p className="mt-3 max-w-[58ch] leading-relaxed text-muted">{item.description}</p>
      </motion.div>
      <span className="sr-only">Stop {index + 1} of {journey.length}</span>
    </li>
  );
}

export default function Journey() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 50%", "end 50%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section id="journey" className="relative mx-auto max-w-6xl px-5 py-28 sm:py-40">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionLabel>journey</SectionLabel>
          <WordReveal text="From Java in 2020 to Google Summer of Code." className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl" />
          <p className="mt-6 max-w-sm text-muted">Newest first. The line fills in as you scroll.</p>
        </div>

        <ol ref={listRef} className="relative">
          <span aria-hidden className="absolute bottom-2 left-[15px] top-2 w-[2px] rounded bg-white/[0.07] sm:left-[23px]" />
          <motion.span
            aria-hidden
            className="absolute bottom-2 left-[15px] top-2 w-[2px] origin-top rounded bg-gradient-to-b from-mint via-[#2fd3c4] to-violet sm:left-[23px]"
            style={{ scaleY: fill }}
          />
          {journey.map((item, i) => (
            <Stop key={item.title} item={item} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}
