"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useScroll, useTransform } from "motion/react";
import { achievements, profile, skills } from "@/data/portfolio";
import { CONTAINER, EASE, H2, SECTION_Y, SectionLabel, WordReveal } from "./motion";

function CountUp({ value, format }: { value: number; format: "plain" | "rank" | "percentile" }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const [n, setN] = useState(format === "plain" ? value - 25 : 0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(value);
      return;
    }
    const controls = animate(format === "plain" ? value - 25 : 0, value, {
      duration: format === "plain" ? 1.2 : 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setN,
    });
    return () => controls.stop();
  }, [inView, value, format]);

  const text =
    format === "percentile"
      ? n.toFixed(1)
      : format === "rank"
        ? Math.round(n).toLocaleString("en-IN")
        : String(Math.round(n));

  return (
    <span ref={ref} className="tabular-nums">
      {format === "rank" && <span className="mr-0.5 text-[0.6em] text-dim">#</span>}
      {text}
      {format === "percentile" && <span className="ml-1 text-[0.45em] text-dim">%ile</span>}
    </span>
  );
}

export default function About() {
  const photoRef = useRef<HTMLDivElement>(null);
  const inView = useInView(photoRef, { once: true, margin: "0px 0px -20% 0px" });
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section id="about" className={`relative ${CONTAINER} ${SECTION_Y}`}>
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div ref={photoRef} className="relative mx-auto w-full max-w-[300px] sm:max-w-sm lg:sticky lg:top-28">
          <motion.div
            className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-raised"
            initial={{ clipPath: "inset(100% 0% 0% 0% round 24px)" }}
            animate={inView ? { clipPath: "inset(0% 0% 0% 0% round 24px)" } : undefined}
            transition={{ duration: 1.3, ease: EASE }}
          >
            <motion.div style={{ y: imgY }} className="absolute inset-x-0 inset-y-[-7%]">
              <Image
                src={profile.image}
                alt="Portrait of Satyam Chauhan"
                fill
                sizes="(min-width: 1024px) 384px, 90vw"
                className="object-cover object-[50%_30%] grayscale-[35%] contrast-[1.05]"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-transparent to-accent/10" />
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: 1, duration: 0.8, ease: EASE }}
              className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-white/10 bg-bg/60 px-4 py-3 backdrop-blur-md"
            >
              <div>
                <p className="text-sm font-medium">Satyam Chauhan</p>
                <p className="font-mono text-xs text-muted">NIT Kurukshetra</p>
              </div>
              <span className="flex items-center gap-2 font-mono text-xs text-signal">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
                </span>
                open to work
              </span>
            </motion.div>
          </motion.div>
          <div aria-hidden className="glow absolute -inset-3 -z-10 rounded-[2rem] sm:-inset-6 bg-gradient-to-br from-accent/30 via-transparent to-signal/20 blur-2xl" />
        </div>

        <div>
          <SectionLabel>about me</SectionLabel>
          <WordReveal
            text="I build whatever the problem needs."
            className={H2}
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 1, ease: EASE, delay: 0.3 }}
            className="mt-8 max-w-[60ch] space-y-5 text-lg leading-relaxed text-muted"
          >
            <p>
              I don&apos;t stay in one layer. I&apos;ve written a compiler that emits x86 assembly, a file system that
              keeps going when a node dies, Go agents that watch Windows servers, and the test system behind a transit
              platform. The part I enjoy most is the same every time: picking up a system I don&apos;t know yet and
              working out how it really behaves.
            </p>
            <p>
              Most recently I interned at <span className="text-fg">HSBC</span>, automating Windows Server
              operations. Before that I was a <span className="text-fg">Google Summer of Code 2025</span> contributor
              with OneBusAway, and I study AI and machine learning at NIT Kurukshetra.
            </p>
          </motion.div>

          <ul className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2">
            {skills.map((s, i) => (
              <motion.li
                key={s.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i, duration: 0.8 }}
                className="group relative bg-bg p-6 transition-colors hover:bg-surface"
              >
                <span className="absolute left-0 top-6 h-5 w-[2px] origin-top scale-y-0 bg-signal transition-transform duration-500 group-hover:scale-y-100" />
                <h3 className="font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.body}</p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* record */}
      <div className="mt-20 grid grid-cols-[minmax(0,1fr)] gap-10 border-t border-white/[0.07] pt-14 sm:mt-28 md:grid-cols-3 md:gap-8">
        {achievements.map((a, i) => (
          <motion.div
            key={a.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 1, ease: EASE, delay: i * 0.12 }}
          >
            <p className="whitespace-nowrap font-display text-5xl font-bold tracking-tight lg:text-6xl">
              <CountUp value={a.value} format={a.format} />
            </p>
            <p className="mt-3 font-medium">{a.label}</p>
            <p className="mt-1 max-w-[32ch] text-sm leading-relaxed text-muted">{a.detail}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
