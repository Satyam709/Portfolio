"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import type { ArtKind } from "@/data/portfolio";

/** Restarts a numbered sequence while the panel is on screen. */
function useLoop(steps: number, stepMs: number, holdMs = 2200) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(reduce ? steps : 0);

  useEffect(() => {
    if (reduce) { setStep(steps); return; }
    if (!inView) return;
    setStep(0);
    let s = 0;
    let t: number;
    const tick = () => {
      s += 1;
      if (s > steps) {
        t = window.setTimeout(() => { s = 0; setStep(0); t = window.setTimeout(tick, stepMs); }, holdMs);
        return;
      }
      setStep(s);
      t = window.setTimeout(tick, stepMs);
    };
    t = window.setTimeout(tick, stepMs);
    return () => clearTimeout(t);
  }, [inView, steps, stepMs, holdMs, reduce]);

  return { ref, step };
}

function Chrome({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-white/10 bg-bg/90 shadow-2xl">
      <div className="flex shrink-0 items-center gap-2 border-b border-white/[0.06] px-3 py-2.5 sm:px-4 sm:py-3">
        <span data-traffic className="flex gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="ml-3 truncate font-mono text-[11px] text-dim">{title}</span>
      </div>
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  );
}

/* ---------- integration test harness: a terminal run ---------- */
function Harness() {
  const lines: [string, string][] = [
    ["$", "validator run realtime"],
    ["›", "docker  boot oba-server"],
    ["✓", "env     containers healthy"],
    ["✓", "gtfs    feed loaded"],
    ["~", "clock   frozen at 08:00"],
    ["✓", "arrivals      pass"],
    ["✓", "trip-updates  pass"],
    ["✓", "vehicles      pass"],
    ["●", "passed, env torn down"],
  ];
  const { ref, step } = useLoop(lines.length, 520);
  return (
    <div ref={ref} className="h-full">
      <Chrome title="~/oba/api-validator">
        <div className="space-y-1 p-4 font-mono text-[11px] leading-[1.6] sm:space-y-1.5 sm:p-5 sm:text-[13px]">
          {lines.map(([mark, text], i) => (
            <motion.div
              key={i}
              initial={false}
              animate={{ opacity: i < step ? 1 : 0, x: i < step ? 0 : -6 }}
              transition={{ duration: 0.3 }}
              className="flex min-w-0 gap-2.5 whitespace-pre sm:gap-3"
            >
              <span className={mark === "$" ? "text-[color:var(--p)]" : mark === "~" ? "text-accent-soft" : mark === "›" ? "text-dim" : "text-signal"}>
                {mark}
              </span>
              <span className={`min-w-0 truncate ${i === 0 ? "text-fg" : i === lines.length - 1 ? "text-signal" : "text-muted"}`}>{text}</span>
            </motion.div>
          ))}
          <span className="inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-[color:var(--p)]" />
        </div>
      </Chrome>
    </div>
  );
}

/* ---------- maths club platform: a page assembling ---------- */
function Web() {
  const { ref, step } = useLoop(5, 450, 2600);
  const glyphs = ["∑", "∫", "π", "∞", "√", "Δ"];
  return (
    <div ref={ref} className="h-full">
      <Chrome title="anantnitkkr.com">
        <div className="absolute inset-0 overflow-hidden p-4 [mask-image:linear-gradient(to_bottom,black_80%,transparent)] sm:p-5">
          <div className="flex items-center justify-between">
            <span className="font-display text-sm font-bold">anant</span>
            <div className="flex gap-2">
              {[0, 1, 2].map((k) => <span key={k} className="h-1.5 w-8 rounded-full bg-white/10" />)}
              <span className="h-1.5 w-10 rounded-full bg-accent/70" />
            </div>
          </div>
          <motion.div
            animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : 10 }}
            transition={{ duration: 0.6 }}
            className="relative mt-4 rounded-lg border border-white/[0.06] bg-gradient-to-br from-accent/25 to-transparent p-4 sm:mt-6 sm:p-5"
          >
            <p className="max-w-[60%] font-display text-lg font-bold leading-tight sm:text-2xl">The Mathematical Club</p>
            <p className="mt-2 h-1.5 w-2/3 rounded-full bg-white/15" />
            <p className="mt-1.5 h-1.5 w-1/2 rounded-full bg-white/10" />
            {glyphs.map((g, k) => (
              <motion.span
                key={g}
                className="absolute font-display text-accent-soft/70"
                style={{ right: `${8 + (k % 3) * 14}%`, top: `${12 + Math.floor(k / 3) * 42}%`, fontSize: 14 + (k % 3) * 6 }}
                animate={{ y: [0, -6, 0], rotate: [0, k % 2 ? 8 : -8, 0] }}
                transition={{ duration: 3 + k * 0.4, repeat: Infinity, ease: "easeInOut" }}
              >
                {g}
              </motion.span>
            ))}
          </motion.div>
          <div className="mt-3 grid grid-cols-3 gap-2 sm:mt-4 sm:gap-3">
            {[2, 3, 4].map((s, k) => (
              <motion.div
                key={k}
                animate={{ opacity: step >= s ? 1 : 0.15, y: step >= s ? 0 : 8 }}
                transition={{ duration: 0.5 }}
                className="rounded-lg border border-white/[0.06] bg-white/[0.03] p-2 sm:p-3"
              >
                <div className="h-10 rounded bg-gradient-to-br from-white/10 to-white/[0.02] sm:h-16" />
                <p className="mt-2 h-1.5 w-3/4 rounded-full bg-white/15" />
                <p className="mt-1 h-1.5 w-1/2 rounded-full bg-white/10" />
              </motion.div>
            ))}
          </div>
          <motion.div
            animate={{ opacity: step >= 5 ? 1 : 0, scale: step >= 5 ? 1 : 0.95 }}
            className="absolute bottom-3 right-3 z-10 flex items-center gap-2 rounded-lg border border-signal/30 bg-bg/90 px-3 py-2 font-mono text-[10px] text-signal sm:bottom-4 sm:right-4 sm:text-[11px]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-signal" /> signed in with NextAuth
          </motion.div>
        </div>
      </Chrome>
    </div>
  );
}

/* ---------- compiler: source, tokens, tree, assembly ---------- */
function Compiler() {
  const { ref, step } = useLoop(4, 900, 2600);
  const tokens = [
    ["let", "kw"], ["x", "id"], ["=", "op"], ["a", "id"], ["+", "op"], ["b", "id"], ["*", "op"], ["2", "num"], [";", "op"],
  ];
  const tokColor: Record<string, string> = {
    kw: "border-accent/50 text-accent-soft", id: "border-white/20 text-fg", op: "border-amber-400/40 text-amber-300", num: "border-signal/40 text-signal",
  };
  const asm = ["mov  eax, [b]", "imul eax, 2", "add  eax, [a]", "mov  [x], eax"];
  // tree: = ( x , + ( a , * ( b , 2 ) ) )
  const nodes = [
    { x: 160, y: 22, l: "=" }, { x: 90, y: 70, l: "x" }, { x: 230, y: 70, l: "+" },
    { x: 180, y: 118, l: "a" }, { x: 280, y: 118, l: "*" }, { x: 245, y: 166, l: "b" }, { x: 315, y: 166, l: "2" },
  ];
  const edges = [[0, 1], [0, 2], [2, 3], [2, 4], [4, 5], [4, 6]];
  return (
    <div ref={ref} className="h-full">
      <Chrome title="yac main.src">
        <div className="flex h-full flex-col gap-3 p-4 font-mono text-[11px] sm:gap-4 sm:p-5 sm:text-[12px]">
          <p className="shrink-0 text-fg"><span className="text-dim">1 </span> let x = a + b * 2;</p>
          <div className="flex shrink-0 flex-wrap gap-1.5">
            {tokens.map(([t, k], i) => (
              <motion.span
                key={i}
                animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : -8 }}
                transition={{ delay: step >= 1 ? i * 0.05 : 0, duration: 0.3 }}
                className={`rounded border px-1.5 py-0.5 ${tokColor[k]}`}
              >
                {t}
              </motion.span>
            ))}
          </div>
          <svg viewBox="0 0 400 190" className="min-h-0 w-full flex-1">
            {edges.map(([a, b], i) => (
              <motion.line
                key={i}
                x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y}
                strokeWidth="1.5"
                style={{ stroke: "color-mix(in oklab, var(--p) 55%, transparent)" }}
                initial={false}
                animate={{ pathLength: step >= 2 ? 1 : 0 }}
                transition={{ delay: step >= 2 ? i * 0.08 : 0, duration: 0.4 }}
              />
            ))}
            {nodes.map((n, i) => (
              <motion.g key={i} initial={false} animate={{ opacity: step >= 2 ? 1 : 0, scale: step >= 2 ? 1 : 0.4 }} transition={{ delay: step >= 2 ? i * 0.07 : 0 }} style={{ transformOrigin: `${n.x}px ${n.y}px` }}>
                <circle cx={n.x} cy={n.y} r="14" style={{ fill: "var(--color-raised)", stroke: /[=+*]/.test(n.l) ? "var(--p)" : "color-mix(in oklab, var(--color-white) 30%, transparent)" }} />
                <text x={n.x} y={n.y + 4} textAnchor="middle" style={{ fill: "var(--color-fg)" }} fontSize="12" fontFamily="inherit">{n.l}</text>
              </motion.g>
            ))}
          </svg>
          <div className="grid shrink-0 grid-cols-2 gap-x-3 gap-y-1 rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5 sm:gap-x-4 sm:p-3">
            {asm.map((a, i) => (
              <motion.p key={i} animate={{ opacity: step >= 3 ? 1 : 0.1 }} transition={{ delay: step >= 3 ? i * 0.12 : 0 }} className="text-muted">
                <span className="text-[color:var(--p)]">{a.split(" ")[0]}</span>{a.slice(a.indexOf(" "))}
              </motion.p>
            ))}
          </div>
        </div>
      </Chrome>
    </div>
  );
}

/* ---------- payments: money and webhooks moving between apps ---------- */
function Flow() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const run = inView && !reduce;
  const nodes = [
    { x: 60, y: 120, label: "Customer app" },
    { x: 200, y: 50, label: "Flow API" },
    { x: 340, y: 120, label: "Merchant app" },
    { x: 200, y: 200, label: "Bank" },
  ];
  const paths = [
    { d: "M60 120 Q110 60 200 50", c: "var(--color-signal)", label: "pay ₹499" },
    { d: "M200 50 Q290 60 340 120", c: "var(--color-accent-soft)", label: "webhook" },
    { d: "M200 50 L200 200", c: "var(--color-fg)", label: "settle" },
    { d: "M200 200 Q120 190 60 120", c: "var(--color-signal)", label: "receipt" },
  ];
  return (
    <div ref={ref} className="relative h-full overflow-hidden rounded-xl border border-white/10 bg-bg/90">
      <svg viewBox="0 0 400 250" className="absolute inset-x-0 top-0 h-[calc(100%-3.25rem)] w-full p-3 sm:p-4">
        {paths.map((p, i) => (
          <g key={i}>
            <path d={p.d} fill="none" style={{ stroke: "color-mix(in oklab, var(--color-white) 14%, transparent)" }} strokeWidth="1.5" strokeDasharray="4 5" />
            {run && (
              <circle r="4.5" style={{ fill: p.c, filter: `drop-shadow(0 0 6px ${p.c})` }}>
                <animateMotion dur="2.4s" begin={`${i * 0.6}s`} repeatCount="indefinite" path={p.d} keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".6 0 .4 1" />
              </circle>
            )}
          </g>
        ))}
        {nodes.map((n) => (
          <g key={n.label}>
            <rect x={n.x - 46} y={n.y - 17} width="92" height="34" rx="9" style={{ fill: "var(--color-raised)", stroke: "color-mix(in oklab, var(--color-white) 16%, transparent)" }} />
            <text x={n.x} y={n.y + 4} textAnchor="middle" style={{ fill: "var(--color-fg)" }} fontSize="11" fontFamily="var(--font-geist-mono)">{n.label}</text>
          </g>
        ))}
      </svg>
      <div className="absolute bottom-3 left-3 right-3 font-mono text-[10px] sm:bottom-4 sm:left-4 sm:right-4 sm:text-[11px]">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 rounded-lg border border-white/[0.07] bg-bg/80 px-3 py-2 backdrop-blur">
          <span className="truncate text-muted">POST /webhooks/merchant</span>
          <span className="text-signal">200 payment.succeeded</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- leetcode enhancer: insights panel over a problem ---------- */
function Leetcode() {
  const { ref, step } = useLoop(3, 700, 3000);
  const bars = [38, 62, 88, 54, 72, 46, 94, 66, 80, 58, 70, 90];
  return (
    <div ref={ref} className="h-full">
      <Chrome title="leetcode.com/problems/two-sum">
        <div className="flex h-full flex-col p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <p className="font-medium">1. Two Sum</p>
            <span className="rounded-full bg-[#00b8a3]/15 px-2 py-0.5 text-[11px] text-[#00b8a3]">Easy</span>
          </div>
          <p className="mt-2 h-1.5 w-11/12 rounded-full bg-white/10" />
          <p className="mt-1.5 h-1.5 w-3/4 rounded-full bg-white/10" />
          <motion.div
            animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : 16 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 flex min-h-0 flex-1 flex-col rounded-lg border border-[color:color-mix(in_oklab,var(--p)_30%,transparent)] bg-[color:color-mix(in_oklab,var(--p)_5%,transparent)] p-3 sm:mt-5 sm:p-4"
          >
            <div className="flex items-center justify-between gap-3 font-mono text-[10px] sm:text-[11px]">
              <span className="shrink-0 text-[color:var(--p)]">Enhancer insights</span>
              <span className="hidden truncate text-dim min-[420px]:inline">last 12 submissions</span>
            </div>
            <div className="mt-3 flex min-h-[3rem] flex-1 items-end gap-1 sm:mt-4 sm:gap-1.5">
              {bars.map((h, i) => (
                <motion.span
                  key={i}
                  className="flex-1 rounded-t bg-[image:linear-gradient(to_top,color-mix(in_oklab,var(--p)_30%,transparent),var(--p))]"
                  initial={false}
                  animate={{ height: step >= 2 ? `${h}%` : "4%" }}
                  transition={{ delay: step >= 2 ? i * 0.04 : 0, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                />
              ))}
            </div>
            <div className="mt-3 grid shrink-0 grid-cols-3 gap-2 font-mono text-[10px] sm:mt-4 sm:text-[11px]">
              {[["runtime", "beats 91%"], ["memory", "beats 64%"], ["streak", "12 days"]].map(([k, v]) => (
                <motion.div key={k} animate={{ opacity: step >= 3 ? 1 : 0 }} className="rounded border border-white/[0.06] p-2">
                  <p className="text-dim">{k}</p>
                  <p className="text-fg">{v}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Chrome>
    </div>
  );
}

export default function Art({ kind }: { kind: ArtKind }) {
  switch (kind) {
    case "harness": return <Harness />;
    case "web": return <Web />;
    case "compiler": return <Compiler />;
    case "flow": return <Flow />;
    case "leetcode": return <Leetcode />;
  }
}
