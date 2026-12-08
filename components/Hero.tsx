"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { profile } from "@/data/portfolio";
import ParticleName from "./ParticleName";
import { EASE, Magnetic } from "./motion";

function RoleTicker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <>
      <span className="sr-only">{profile.roles.join(", ")}</span>
      {/* every role sits invisibly in the same grid cell, so the box is always as wide
          as the longest role and nothing around it shifts when the text changes */}
      <span aria-hidden className="relative inline-grid overflow-hidden py-[0.1em] align-bottom">
        {profile.roles.map((r) => (
          <span key={r} className="invisible col-start-1 row-start-1 whitespace-nowrap">{r}</span>
        ))}
        <AnimatePresence initial={false}>
          <motion.span
            key={i}
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-110%", opacity: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="col-start-1 row-start-1 whitespace-nowrap text-center text-fg"
          >
            {profile.roles[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </>
  );
}

export default function Hero() {
  const slotRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const contentOpacity = useTransform(scrollYProgress, [0.1, 0.8], [1, 0]);
  const reduce = useReducedMotion();

  const appear = (delay: number) => ({
    initial: { opacity: 0, y: 24, filter: "blur(8px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <section ref={heroRef} id="top" className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-5 pb-24 pt-28 [@media(max-height:620px)]:pb-12 [@media(max-height:620px)]:pt-24">
      {/* glows from the original site, softer and slowly drifting */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <motion.div
          className="glow absolute left-[5%] top-[5%] h-[60vmax] w-[60vmax] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-accent)_30%,transparent),transparent)] will-change-transform"
          animate={{ x: [0, 60, -20, 0], y: [0, 40, 80, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="glow absolute -bottom-[5%] right-[2%] h-[52vmax] w-[52vmax] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-signal)_13%,transparent),transparent)] will-change-transform"
          animate={{ x: [0, -70, 10, 0], y: [0, -30, -60, 0] }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="grid-lines absolute inset-0" />
      </div>

      <ParticleName text={profile.name} slotRef={slotRef} />

      <motion.div style={reduce ? undefined : { y: contentY, opacity: contentOpacity }} className="relative z-10 flex w-full flex-col items-center text-center">
        <motion.p {...appear(0.9)} className="font-mono text-sm text-muted sm:text-base">
          <span className="text-signal">~/</span> hi, I&apos;m
        </motion.p>

        <h1 className="sr-only">Satyam Chauhan, full-stack developer</h1>
        <div ref={slotRef} aria-hidden data-name-slot className="h-[clamp(80px,min(21vw,24svh),340px)] w-[min(1360px,94vw)]" />

        <motion.p {...appear(1.3)} className="mt-5 text-xl text-muted sm:mt-6 sm:text-2xl">
          <RoleTicker />
        </motion.p>

        <motion.p {...appear(1.5)} className="mt-5 max-w-xl text-balance font-mono text-sm text-muted sm:mt-6 sm:text-base">
          <span className="text-accent-soft">{"//"}</span> {profile.quote}
        </motion.p>

        <motion.div {...appear(1.7)} className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-10">
          <Magnetic>
            <a
              href="#work"
              className="group relative inline-flex min-w-[10.5rem] items-center justify-center overflow-hidden rounded-xl bg-accent px-7 py-3.5 font-medium text-on-accent"
            >
              <span className="absolute inset-0 -translate-x-full bg-[image:var(--sweep)] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0" />
              <span className="relative transition-colors duration-500 group-hover:text-bg">View my work</span>
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#contact"
              className="inline-flex min-w-[10.5rem] items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-7 py-3.5 font-medium transition-colors hover:border-white/40"
            >
              Contact me
            </a>
          </Magnetic>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-8 z-10 flex h-11 w-7 justify-center rounded-full border-2 border-white/30 pt-2 [@media(max-height:620px)]:hidden"
      >
        <motion.span
          className="h-2 w-1 rounded-full bg-signal"
          animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.a>
    </section>
  );
}
