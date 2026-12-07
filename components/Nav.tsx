"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { FiGithub, FiLinkedin, FiMail, FiMenu, FiX } from "react-icons/fi";
import { profile } from "@/data/portfolio";
import { EASE } from "./motion";

const links = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "journey", label: "Journey" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setCompact(v > 40));

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    const hero = document.getElementById("top");
    if (hero) {
      const heroIo = new IntersectionObserver(([e]) => e.isIntersecting && setActive(null), {
        rootMargin: "-45% 0px -50% 0px",
      });
      heroIo.observe(hero);
      return () => {
        io.disconnect();
        heroIo.disconnect();
      };
    }
    return () => io.disconnect();
  }, []);

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-violet to-mint"
        style={{ scaleX: scrollYProgress }}
      />
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: EASE, delay: 1.6 }}
        className="fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-4"
      >
        <nav
          aria-label="Main"
          className={`flex w-full max-w-5xl items-center justify-between gap-4 rounded-2xl border px-3 py-2 transition-all duration-500 ${
            compact
              ? "border-white/10 bg-bg/70 shadow-[0_10px_40px_-10px_rgba(0,0,0,.6)] backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <a href="#top" className="group flex items-center gap-2 pl-2 font-display text-lg font-bold">
            <span className="font-mono text-violet-soft transition-colors group-hover:text-mint">&lt;/&gt;</span>
            Satyam
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.id} className="relative">
                <a
                  href={`#${l.id}`}
                  className={`relative z-10 block rounded-lg px-3.5 py-2 text-sm transition-colors ${
                    active === l.id ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {l.label}
                </a>
                {active === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-lg bg-white/[0.07]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-1 md:flex">
            <a aria-label="GitHub" href={profile.github} target="_blank" rel="noopener" className="rounded-lg p-2.5 text-muted transition-colors hover:bg-white/5 hover:text-fg">
              <FiGithub />
            </a>
            <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noopener" className="rounded-lg p-2.5 text-muted transition-colors hover:bg-white/5 hover:text-fg">
              <FiLinkedin />
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener"
              className="ml-2 rounded-lg bg-violet px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#5d47b2]"
            >
              Resume
            </a>
          </div>

          <button
            className="rounded-lg p-2.5 text-fg md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-30 flex flex-col justify-center bg-bg/95 px-8 backdrop-blur-xl md:hidden"
            initial={{ clipPath: "circle(0% at 92% 6%)" }}
            animate={{ clipPath: "circle(150% at 92% 6%)" }}
            exit={{ clipPath: "circle(0% at 92% 6%)" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <ul className="space-y-2">
              {links.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, ease: EASE, duration: 0.6 }}
                >
                  <a href={`#${l.id}`} onClick={() => setOpen(false)} className="font-display text-5xl font-bold">
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-12 flex gap-3">
              <a href={profile.resume} target="_blank" rel="noopener" className="rounded-lg bg-violet px-5 py-3 font-medium">
                Resume
              </a>
              <a aria-label="GitHub" href={profile.github} target="_blank" rel="noopener" className="rounded-lg border border-white/15 p-3.5"><FiGithub /></a>
              <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noopener" className="rounded-lg border border-white/15 p-3.5"><FiLinkedin /></a>
              <a aria-label="Email" href={`mailto:${profile.email}`} className="rounded-lg border border-white/15 p-3.5"><FiMail /></a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
