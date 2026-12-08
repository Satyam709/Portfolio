"use client";

import { useEffect, useRef } from "react";

/**
 * The hero's signature moment.
 * Ambient constellation particles drift across the hero (the original site's
 * background), while a second set flies in and assembles the name. The cursor
 * pushes letters apart and they spring back; scrolling away scatters them.
 *
 * `slotRef` is an empty element in the layout: its box is where the name is drawn.
 */
type Dot = {
  x: number; y: number; vx: number; vy: number;
  hx: number; hy: number; // home
  sx: number; sy: number; // scatter direction
  delay: number; size: number; t: number; color: string;
};
type Star = { x: number; y: number; vx: number; vy: number; r: number };

// colours come from the active theme's CSS variables (see globals.css)
const pal = {
  a: [139, 116, 255], b: [47, 211, 196], c: [0, 255, 163],
  line: [154, 136, 240], dot: [237, 237, 243], signal: [0, 255, 163],
};
function cssRGB(name: string, fallback: number[]) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const m = /^#([0-9a-f]{6})$/i.exec(v);
  return m ? [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16)) : fallback;
}
function readPalette() {
  pal.a = cssRGB("--name-a", pal.a);
  pal.b = cssRGB("--name-b", pal.b);
  pal.c = cssRGB("--name-c", pal.c);
  pal.line = cssRGB("--star-line", pal.line);
  pal.dot = cssRGB("--star-dot", pal.dot);
  pal.signal = cssRGB("--color-signal", pal.signal);
}
const rgba = (c: number[], a: number) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

function mix(a: number[], b: number[], t: number) {
  return a.map((v, i) => Math.round(v + (b[i] - v) * t));
}
function brand(t: number) {
  const c = t < 0.55 ? mix(pal.a, pal.b, t / 0.55) : mix(pal.b, pal.c, (t - 0.55) / 0.45);
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

export default function ParticleName({
  text,
  slotRef,
}: {
  text: string;
  slotRef: React.RefObject<HTMLDivElement | null>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const host = canvas.parentElement!;
    const ctx = canvas.getContext("2d")!;
    readPalette();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0, H = 0, dpr = 1;
    let dots: Dot[] = [];
    let stars: Star[] = [];
    let raf = 0;
    let start = performance.now();
    let scatter = 0;
    let visible = true;
    const mouse = { x: -9999, y: -9999, active: false };

    const fontFamily = () =>
      getComputedStyle(document.documentElement).getPropertyValue("--font-bricolage").trim() || "sans-serif";

    // layout position of the slot inside the host, ignoring transforms
    // (the hero copy drifts on scroll, which would skew getBoundingClientRect)
    function slotBox() {
      const slot = slotRef.current;
      if (!slot) return null;
      let x = 0, y = 0;
      let el: HTMLElement | null = slot;
      while (el && el !== host) {
        x += el.offsetLeft;
        y += el.offsetTop;
        el = el.offsetParent as HTMLElement | null;
      }
      return { left: x, top: y, width: slot.offsetWidth, height: slot.offsetHeight };
    }

    function sampleText() {
      const box = slotBox();
      if (!box || !box.width || !box.height) return [];
      const ox = box.left;
      const oy = box.top;

      const off = document.createElement("canvas");
      off.width = Math.ceil(box.width);
      off.height = Math.ceil(box.height);
      const o = off.getContext("2d")!;

      // fit the word to the slot
      let size = box.height;
      o.font = `800 ${size}px ${fontFamily()}`;
      const measured = o.measureText(text).width;
      if (measured > box.width) size *= box.width / measured;
      o.font = `800 ${size}px ${fontFamily()}`;
      o.textAlign = "center";
      o.textBaseline = "middle";
      o.fillStyle = "#fff";
      o.fillText(text, off.width / 2, off.height / 2 + size * 0.04);

      const gap = box.width < 500 ? 3 : box.width < 900 ? 4 : 5;
      const data = o.getImageData(0, 0, off.width, off.height).data;
      const out: Dot[] = [];
      for (let y = 0; y < off.height; y += gap) {
        for (let x = 0; x < off.width; x += gap) {
          if (data[(y * off.width + x) * 4 + 3] > 128) {
            const hx = ox + x, hy = oy + y;
            const ang = Math.random() * Math.PI * 2;
            const t = x / off.width;
            out.push({
              hx, hy,
              x: reduce ? hx : Math.random() * W,
              y: reduce ? hy : Math.random() * H,
              vx: 0, vy: 0,
              sx: Math.cos(ang), sy: Math.sin(ang) - 0.4,
              // letters assemble left to right, with a little jitter
              delay: reduce ? 0 : t * 700 + Math.random() * 350,
              size: gap * (0.42 + Math.random() * 0.22),
              t,
              color: brand(t),
            });
          }
        }
      }
      return out;
    }

    function makeStars() {
      const n = Math.min(110, Math.floor((W * H) / 14000));
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.3 + 0.3,
      }));
    }

    let lastSlot = "";
    function resize(force = false) {
      const nextW = host.clientWidth, nextH = host.clientHeight;
      const b = slotBox();
      const slotKey = b ? `${b.left},${b.top},${b.width},${b.height}` : "";
      // mobile browsers fire resize when the URL bar slides; ignore no-op resizes
      if (!force && nextW === W && Math.abs(nextH - H) < 2 && slotKey === lastSlot) return;
      lastSlot = slotKey;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = nextW;
      H = nextH;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      makeStars();
      const fresh = sampleText();
      // keep the intro from replaying on resize once it has played
      if (dots.length && performance.now() - start > 1500) {
        fresh.forEach((d) => { d.x = d.hx; d.y = d.hy; d.delay = 0; });
      }
      dots = fresh;
    }

    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const t = now - start;
      ctx.clearRect(0, 0, W, H);

      // ambient constellation
      for (const s of stars) {
        s.x += s.vx; s.y += s.vy;
        if (s.x < 0) s.x = W; if (s.x > W) s.x = 0;
        if (s.y < 0) s.y = H; if (s.y > H) s.y = 0;
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < stars.length; i++) {
        const a = stars[i];
        for (let j = i + 1; j < stars.length; j++) {
          const b = stars[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 120 * 120) {
            ctx.strokeStyle = rgba(pal.line, 0.14 * (1 - Math.sqrt(d2) / 120));
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        if (mouse.active) {
          const dx = a.x - mouse.x, dy = a.y - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < 180) {
            ctx.strokeStyle = rgba(pal.signal, 0.35 * (1 - d / 180));
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
          }
        }
        ctx.fillStyle = rgba(pal.dot, 0.55);
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
      }

      // the name
      const R = Math.max(70, Math.min(W, H) * 0.12);
      const flung = scatter * scatter * Math.max(W, H) * 0.7;
      for (const d of dots) {
        if (t < d.delay) continue;
        const tx = d.hx + d.sx * flung;
        const ty = d.hy + d.sy * flung;
        let ax = (tx - d.x) * 0.045;
        let ay = (ty - d.y) * 0.045;
        if (mouse.active && !reduce) {
          const dx = d.x - mouse.x, dy = d.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R * R) {
            const dist = Math.sqrt(d2) || 1;
            const f = (1 - dist / R) * 5.5;
            ax += (dx / dist) * f;
            ay += (dy / dist) * f;
          }
        }
        d.vx = (d.vx + ax) * 0.82;
        d.vy = (d.vy + ay) * 0.82;
        d.x += d.vx; d.y += d.vy;
        ctx.globalAlpha = 1 - scatter * 0.9;
        ctx.fillStyle = d.color;
        ctx.fillRect(d.x, d.y, d.size, d.size);
      }
      ctx.globalAlpha = 1;
    }

    const onMove = (e: PointerEvent) => {
      // fingers scroll the page; only a real pointer should push the letters
      if (e.pointerType === "touch") return;
      const r = host.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = true;
    };
    const onLeave = () => { mouse.active = false; mouse.x = mouse.y = -9999; };
    const onScroll = () => {
      const r = host.getBoundingClientRect();
      scatter = Math.min(1, Math.max(0, -r.top / (r.height * 0.75)));
    };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(host);

    let resizeTimer = 0;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => resize(), 120);
    };

    let cancelled = false;
    const family = fontFamily();
    Promise.race([
      // a fallback face in the stack may not exist locally and reject; that's fine
      document.fonts.load(`800 100px ${family}`).catch(() => {}).then(() => document.fonts.ready),
      new Promise((r) => setTimeout(r, 2500)), // never hold the intro hostage to a slow font
    ]).finally(() => {
      // start no matter what happened above: a missing font must never hide the name
      if (cancelled) return;
      resize(true);
      onScroll();
      start = performance.now();
      raf = requestAnimationFrame(frame);
    });

    // the slot can change size without a window resize (fonts, layout shifts)
    const ro = new ResizeObserver(() => onResize());
    if (slotRef.current) ro.observe(slotRef.current);

    const onTheme = () => {
      readPalette();
      for (const d of dots) d.color = brand(d.t);
    };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("themechange", onTheme);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    window.removeEventListener("themechange", onTheme);
    };
  }, [text, slotRef]);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0" />;
}
