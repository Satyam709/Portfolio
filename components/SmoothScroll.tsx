"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { MotionConfig, MotionGlobalConfig } from "motion/react";

// Reduced motion: motion's own setting only drops movement and still fades things in.
// For people who asked for less motion, every animation lands on its final frame at once.
if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  MotionGlobalConfig.skipAnimations = true;
}

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Scroll to an in-page section.
 * - `instant`: jump with no animation (used behind the mobile menu, which then fades away).
 * - Otherwise glide. A long trip first cuts to one screen short of the target and glides the
 *   rest, so the page never blurs past thousands of pixels of content on the way.
 */
export function scrollToSection(hash: string, { instant = false } = {}) {
  const el = document.querySelector<HTMLElement>(hash);
  if (!el) return;
  const y = hash === "#top" ? 0 : Math.max(0, el.getBoundingClientRect().top + window.scrollY - 16);
  history.replaceState(null, "", hash);

  const lenis = window.__lenis;
  if (!lenis || instant) {
    lenis?.start();
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo({ top: y, behavior: "instant" });
  } else {
    lenis.start();
    const d = y - window.scrollY;
    const reach = window.innerHeight * 0.75;
    const glide = () => lenis.scrollTo(y, { duration: 0.75, easing: (t) => 1 - Math.pow(1 - t, 3), force: true });
    if (Math.abs(d) > reach * 1.6) {
      lenis.scrollTo(y - Math.sign(d) * reach, { immediate: true, force: true });
      // let the cut paint first: the glide's first frame then isn't a long, jumpy one
      requestAnimationFrame(() => requestAnimationFrame(glide));
    } else glide();
  }

  // keyboard and screen-reader users land where they went, not back at the link
  if (hash !== "#top") {
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }
}

/** Smooth scrolling plus app-wide motion settings (honours reduced motion everywhere). */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // in-page anchor links go through scrollToSection, with or without lenis
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      const a = (e.target as HTMLElement).closest("a[href^='#']") as HTMLAnchorElement | null;
      const hash = a?.getAttribute("href");
      if (!hash || hash.length < 2 || !document.querySelector(hash)) return;
      e.preventDefault();
      scrollToSection(hash);
    };
    document.addEventListener("click", onClick);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => document.removeEventListener("click", onClick);
    }

    // light smoothing: the page closes ~20% of the gap to the wheel target each frame, so it
    // follows input almost at once instead of trailing it by a second-long ease
    const lenis = new Lenis({ lerp: 0.2, wheelMultiplier: 1, smoothWheel: true });
    window.__lenis = lenis;
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
