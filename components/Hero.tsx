"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { profile } from "@/data/portfolio";
import ParticleName from "./ParticleName";
import { EASE, Magnetic } from "./motion";

function RoleTicker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-flex h-[1.3em] overflow-hidden align-bottom" aria-live="polite">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={i}
          initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="text-fg"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  const slotRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const appear = (delay: number) => ({
    initial: { opacity: 0, y: 24, filter: "blur(8px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <section ref={heroRef} id="top" className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-5">
      {/* glows from the original site, softer and slowly drifting */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute left-[15%] top-[20%] h-[42vmax] w-[42vmax] rounded-full bg-violet/25 blur-[120px]"
          animate={{ x: [0, 60, -20, 0], y: [0, 40, 80, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[5%] right-[10%] h-[36vmax] w-[36vmax] rounded-full bg-mint/[0.12] blur-[120px]"
          animate={{ x: [0, -70, 10, 0], y: [0, -30, -60, 0] }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="grid-lines absolute inset-0" />
      </div>

      <ParticleName text={profile.name} slotRef={slotRef} />

      <motion.div style={{ y: contentY, opacity: contentOpacity }} className="relative z-10 flex w-full flex-col items-center text-center">
        <motion.p {...appear(0.9)} className="font-mono text-sm text-muted sm:text-base">
          <span className="text-mint">~/</span> hi, I&apos;m
        </motion.p>

        <h1 className="sr-only">Satyam Chauhan, full-stack developer</h1>
        <div ref={slotRef} aria-hidden className="h-[clamp(110px,21vw,280px)] w-[min(1100px,94vw)]" />

        <motion.p {...appear(1.3)} className="mt-6 text-xl text-muted sm:text-2xl">
          <RoleTicker />
        </motion.p>

        <motion.p {...appear(1.5)} className="mt-6 max-w-xl font-mono text-sm text-muted sm:text-base">
          <span className="text-violet-soft">{"//"}</span> {profile.quote}
        </motion.p>

        <motion.div {...appear(1.7)} className="mt-10 flex flex-wrap justify-center gap-3">
          <Magnetic>
            <a
              href="#work"
              className="group relative inline-flex items-center overflow-hidden rounded-xl bg-violet px-7 py-3.5 font-medium text-white"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-violet via-[#2fd3c4] to-mint transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0" />
              <span className="relative transition-colors duration-500 group-hover:text-bg">View my work</span>
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#contact"
              className="inline-flex items-center rounded-xl border border-white/15 bg-white/[0.03] px-7 py-3.5 font-medium backdrop-blur transition-colors hover:border-white/40"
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
        className="absolute bottom-8 z-10 flex h-11 w-7 justify-center rounded-full border-2 border-white/30 pt-2"
      >
        <motion.span
          className="h-2 w-1 rounded-full bg-mint"
          animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.a>
    </section>
  );
}
