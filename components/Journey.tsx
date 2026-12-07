"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { journey } from "@/data/portfolio";
import { CONTAINER, EASE, H2, SECTION_Y, SectionLabel, WordReveal } from "./motion";

function Stop({ item, lit }: { item: (typeof journey)[number]; lit: boolean }) {
  return (
    <li className="relative pb-14 pl-12 last:pb-0 sm:pl-16">
      <motion.span
        aria-hidden
        data-dot
        className="absolute left-[7px] top-1.5 h-[18px] w-[18px] rounded-full border-2 sm:left-[15px]"
        animate={{
          borderColor: lit ? "#00ffa3" : "rgba(255,255,255,.2)",
          backgroundColor: lit ? "#07070b" : "#0e0e15",
          boxShadow: lit ? "0 0 0 6px rgba(0,255,163,.12), 0 0 24px rgba(0,255,163,.5)" : "0 0 0 0 rgba(0,0,0,0)",
        }}
        transition={{ duration: 0.5 }}
      />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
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
    </li>
  );
}

// how many stops the fill has reached; nothing is lit until the fill has started
const countLit = (marks: number[], v: number) => (v <= 0.001 ? 0 : marks.filter((m) => m <= v + 0.002).length);

export default function Journey() {
  const listRef = useRef<HTMLOListElement>(null);
  const railRef = useRef<HTMLSpanElement>(null);
  // the rail spans first dot to last dot; fill it as that span passes the middle of the screen
  const { scrollYProgress } = useScroll({ target: railRef, offset: ["start center", "end center"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  // the rail runs from the first stop's dot to the last stop's dot, not past it;
  // `marks` is where each dot sits along the rail, from 0 (first) to 1 (last)
  const [tail, setTail] = useState(0);
  const marks = useRef<number[]>([]);
  const [litCount, setLitCount] = useState(0);
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const items = [...list.children] as HTMLElement[];
      const last = items[items.length - 1];
      if (!last) return;
      setTail(Math.max(0, last.offsetHeight - 15));
      const span = last.offsetTop || 1;
      marks.current = items.map((li) => li.offsetTop / span);
      setLitCount(countLit(marks.current, fill.get()));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, [fill]);

  // a stop lights the moment the fill reaches it, and goes dark again if you scroll back above it
  useMotionValueEvent(fill, "change", (v) => {
    const n = countLit(marks.current, v);
    setLitCount((c) => (c === n ? c : n));
  });

  return (
    <section id="journey" className={`relative ${CONTAINER} ${SECTION_Y}`}>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionLabel>journey</SectionLabel>
          <WordReveal text="From Java in 2020 to Google Summer of Code." className={H2} />
          <p className="mt-6 max-w-sm text-muted">Newest first. The line fills in as you scroll.</p>
        </div>

        <div className="relative">
          <span ref={railRef} aria-hidden className="absolute left-[15px] top-[15px] w-[2px] rounded bg-white/[0.07] sm:left-[23px]" style={{ bottom: tail }} />
          <motion.span
            aria-hidden
            className="absolute left-[15px] top-[15px] w-[2px] origin-top rounded bg-gradient-to-b from-mint via-[#2fd3c4] to-violet sm:left-[23px]"
            style={{ scaleY: fill, bottom: tail }}
          />
          <ol ref={listRef} className="relative">
            {journey.map((item, i) => (
              <Stop key={item.title} item={item} lit={i < litCount} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
