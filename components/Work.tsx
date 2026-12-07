"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useScroll, useTransform, MotionValue } from "motion/react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projects } from "@/data/portfolio";
import Art from "./art/Art";
import { SectionLabel, WordReveal } from "./motion";

type Project = (typeof projects)[number];

function useStacked() {
  // the stacking effect needs room: only on wide screens with motion allowed
  const [on, setOn] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const set = () => setOn(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  return on;
}

function Card({
  p,
  i,
  total,
  progress,
  stacked,
}: {
  p: Project;
  i: number;
  total: number;
  progress: MotionValue<number>;
  stacked: boolean;
}) {
  // each card shrinks a little as the ones after it stack on top
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - i) * 0.035]);
  const dim = useTransform(progress, [start, Math.min(1, start + 1 / total)], [0, i === total - 1 ? 0 : 0.45]);

  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${mx}px ${my}px, ${p.accent}22, transparent 65%)`;

  return (
    <div
      className={stacked ? "sticky top-24 flex h-[min(92svh,880px)] items-start pt-4" : "mb-6"}
      style={{ zIndex: i + 1 }}
    >
      <motion.article
        style={stacked ? { scale, top: i * 14 } : undefined}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set(e.clientX - r.left);
          my.set(e.clientY - r.top);
        }}
        onPointerLeave={() => { mx.set(-400); my.set(-400); }}
        className="group relative grid w-full origin-top overflow-hidden rounded-[28px] border border-white/[0.08] bg-surface lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
      >
        <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: spotlight }} />
        <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-[90px]" style={{ background: p.accent }} />

        <div className="relative flex flex-col p-7 sm:p-10 lg:p-12">
          <p className="font-mono text-xs sm:text-sm" style={{ color: p.accent }}>{p.kicker}</p>
          <h3 className="mt-4 font-display text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">{p.title}</h3>
          <p className="mt-5 max-w-[52ch] leading-relaxed text-muted">{p.description}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <li key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted">{t}</li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap gap-3 pt-8">
            <a href={p.github} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium transition-colors hover:border-white/40 hover:bg-white/5">
              <FiGithub /> Source
            </a>
            {p.demo && (
              <a href={p.demo} target="_blank" rel="noopener" className="group/live inline-flex items-center gap-1.5 rounded-xl bg-fg px-4 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-mint">
                Visit live site
                <FiArrowUpRight className="transition-transform group-hover/live:-translate-y-0.5 group-hover/live:translate-x-0.5" />
              </a>
            )}
          </div>
        </div>

        <div className="relative h-[340px] p-4 pt-0 sm:h-[400px] sm:p-6 sm:pt-0 lg:h-auto lg:min-h-[480px] lg:p-6 lg:pl-0">
          <div className="relative h-full rounded-2xl border border-white/[0.06] bg-gradient-to-br from-white/[0.04] to-transparent p-4 sm:p-6">
            <Art kind={p.art} />
          </div>
        </div>

        {stacked && <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-bg" style={{ opacity: dim }} />}
      </motion.article>
    </div>
  );
}

export default function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const stacked = useStacked();

  return (
    <section id="work" className="relative mx-auto max-w-6xl px-5 pt-16 sm:pt-24">
      <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-16 md:flex-row md:items-end">
        <div>
          <SectionLabel>selected work</SectionLabel>
          <WordReveal text="Things I've built" className="font-display text-5xl font-bold tracking-tight sm:text-7xl" />
        </div>
        <p className="max-w-sm text-muted">
          From a GSoC test harness to a compiler written from scratch. Every panel on the right is a live sketch of
          what the project does.
        </p>
      </div>

      <div ref={ref} className={`relative ${stacked ? "pb-[10vh]" : ""}`}>
        {projects.map((p, i) => (
          <Card key={p.title} p={p} i={i} total={projects.length} progress={scrollYProgress} stacked={stacked} />
        ))}
      </div>
    </section>
  );
}
