"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useScroll, useTransform, MotionValue } from "motion/react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projects } from "@/data/portfolio";
import Art from "./art/Art";
import { CONTAINER, H2, SectionLabel, WordReveal } from "./motion";

type Project = (typeof projects)[number];

const STICKY_TOP = 112; // px from the top of the viewport where a stacked card rests
const STEP = 14; // each later card rests this much lower, so the edges of earlier cards peek out

/**
 * Cards stack only when there is room for it: a wide screen, motion allowed,
 * and the tallest card fits under the nav. Otherwise they simply scroll, so a
 * card is never covered before you've read it.
 */
function useStacked(listRef: React.RefObject<HTMLDivElement | null>) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const check = () => {
      if (!mq.matches) return setOn(false);
      const cards = [...list.querySelectorAll("article")] as HTMLElement[];
      const tallest = Math.max(...cards.map((c) => c.offsetHeight));
      setOn(tallest + STICKY_TOP + (cards.length - 1) * STEP + 24 <= window.innerHeight);
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(list);
    mq.addEventListener("change", check);
    window.addEventListener("resize", check);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", check);
      window.removeEventListener("resize", check);
    };
  }, [listRef]);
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
  // a card starts to recede only once the next one is halfway in, so you can read it first
  const seg = 1 / total;
  const from = Math.min(1, i * seg + seg * 0.5);
  const last = i === total - 1;
  const scale = useTransform(progress, [from, 1], [1, last ? 1 : 1 - (total - i) * 0.03]);
  const dim = useTransform(progress, [from, Math.min(1, from + seg * 0.5)], [0, last ? 0 : 0.5]);

  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  // --p is the project colour; flat themes override it with their one accent (--project)
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${mx}px ${my}px, color-mix(in oklab, var(--p) 14%, transparent), transparent 65%)`;

  return (
    <div
      className={stacked ? "sticky flex h-[min(92svh,880px)] items-start" : "mb-5 sm:mb-6"}
      style={stacked ? { top: STICKY_TOP + i * STEP, zIndex: i + 1 } : undefined}
    >
      <motion.article
        style={{ ...(stacked ? { scale } : {}), ["--p" as string]: `var(--project, ${p.accent})` }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          mx.set(e.clientX - r.left);
          my.set(e.clientY - r.top);
        }}
        onPointerLeave={() => { mx.set(-400); my.set(-400); }}
        className="group relative grid w-full origin-top will-change-transform grid-cols-[minmax(0,1fr)] overflow-hidden rounded-3xl border border-white/[0.08] bg-surface lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:rounded-[28px]"
      >
        <motion.div aria-hidden className="spot pointer-events-none absolute inset-0" style={{ background: spotlight }} />
        <div aria-hidden className="glow pointer-events-none absolute -left-40 -top-40 h-[30rem] w-[30rem] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--p)_22%,transparent),transparent)]" />

        <div className="relative flex min-w-0 flex-col p-6 sm:p-10">
          <p className="font-mono text-xs text-[color:var(--p)] sm:text-sm">{p.kicker}</p>
          <h3 className="mt-3 text-balance font-display text-3xl font-bold leading-[1.05] tracking-tight sm:mt-4 sm:text-4xl lg:text-[2.75rem]">
            {p.title}
          </h3>
          <p className="mt-4 max-w-[52ch] leading-relaxed text-muted sm:mt-5">{p.description}</p>
          <ul className="mt-5 flex flex-wrap gap-2 sm:mt-6">
            {p.tags.map((t) => (
              <li key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted">{t}</li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap gap-3 pt-7 sm:pt-8">
            <a href={p.github} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium transition-colors hover:border-white/40 hover:bg-white/5">
              <FiGithub /> Source
            </a>
            {p.demo && (
              <a href={p.demo} target="_blank" rel="noopener" className="group/live inline-flex items-center gap-1.5 rounded-xl bg-fg px-4 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-signal">
                Visit live site
                <FiArrowUpRight className="transition-transform group-hover/live:-translate-y-0.5 group-hover/live:translate-x-0.5" />
              </a>
            )}
          </div>
        </div>

        <div className="relative h-[360px] min-w-0 px-3 pb-3 sm:h-[420px] sm:px-6 sm:pb-6 lg:h-auto lg:min-h-[440px] lg:py-6 lg:pl-0">
          <div data-art className="relative h-full rounded-2xl border border-white/[0.06] bg-gradient-to-br from-white/[0.04] to-transparent p-3 sm:p-5">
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
  const stacked = useStacked(ref);

  return (
    <section id="work" className={`relative ${CONTAINER} pb-8 pt-24 sm:pt-32`}>
      <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-14 md:flex-row md:items-end">
        <div>
          <SectionLabel>selected work</SectionLabel>
          <WordReveal text="Things I've built" className={H2} />
        </div>
        <p className="max-w-sm text-muted">
          From a Raft-replicated file system to a compiler written from scratch. Each project comes with a live sketch of what
          it does.
        </p>
      </div>

      <div ref={ref} className={`relative ${stacked ? "pb-[12vh]" : ""}`}>
        {projects.map((p, i) => (
          <Card key={p.title} p={p} i={i} total={projects.length} progress={scrollYProgress} stacked={stacked} />
        ))}
      </div>
    </section>
  );
}
