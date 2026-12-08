"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import type { ArtKind } from "@/data/portfolio";

/** Restarts a numbered sequence while the panel is on screen. */
function useLoop(steps: number, stepMs: number, holdMs = 2200) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const reduce = useReducedMotion();
  // always 0 on the first render so server and client markup match; the effect jumps to the end under reduced motion
  const [step, setStep] = useState(0);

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

/* ---------- distributed fs: a storage node dies, its chunks are re-replicated peer to peer ---------- */
function Dfs() {
  const { ref, step } = useLoop(4, 1100, 2600);
  const meta = [{ x: 110, l: "meta-2" }, { x: 200, l: "meta-1" }, { x: 290, l: "meta-3" }];
  const stores = [{ x: 62, l: "store-a" }, { x: 154, l: "store-b" }, { x: 246, l: "store-c" }, { x: 338, l: "store-d" }];
  const DEAD = 2;
  const color = ["var(--color-signal)", "var(--color-accent-soft)", "var(--p)"];
  const slot = (node: number, k: number) => ({ x: stores[node].x - 30 + k * 16, y: 196 });
  // chunk c on node n in slot k; `copy` marks the replicas made after store-c dies, and where they came from
  const chunks = [
    { c: 0, n: 0, k: 0 }, { c: 2, n: 0, k: 1 },
    { c: 0, n: 1, k: 0 }, { c: 1, n: 1, k: 1 },
    { c: 0, n: 2, k: 0 }, { c: 1, n: 2, k: 1 }, { c: 2, n: 2, k: 2 },
    { c: 1, n: 3, k: 0 }, { c: 2, n: 3, k: 1 },
    { c: 0, n: 3, k: 2, from: { n: 1, k: 0 } },
    { c: 1, n: 0, k: 2, from: { n: 3, k: 0 } },
    { c: 2, n: 1, k: 2, from: { n: 0, k: 1 } },
  ];
  const status = [
    ["every chunk on 3 nodes", "text-muted"],
    ["heartbeat missed: store-c", "text-danger"],
    ["leader: 3 chunks under-replicated", "text-[color:var(--p)]"],
    ["copying chunks node to node", "text-[color:var(--p)]"],
    ["3/3 replicas again, sha-256 verified", "text-signal"],
  ][step];
  const dead = step >= 1;
  return (
    <div ref={ref} className="relative h-full overflow-hidden rounded-xl border border-white/10 bg-bg/90">
      <svg viewBox="0 0 400 250" className="absolute inset-x-0 top-0 h-[calc(100%-3.25rem)] w-full p-3 sm:p-4">
        {/* raft: the leader heartbeats its followers */}
        {[0, 2].map((i) => (
          <line key={i} x1={200} y1={36} x2={meta[i].x} y2={36} strokeWidth="1.5" strokeDasharray="3 4"
            style={{ stroke: "color-mix(in oklab, var(--color-accent-soft) 45%, transparent)" }} />
        ))}
        {/* control plane to storage nodes: metadata only, never file data */}
        {stores.map((s, i) => (
          <motion.line key={s.l} x1={200} y1={52} x2={s.x} y2={150} strokeWidth="1" strokeDasharray="2 5"
            initial={false}
            animate={{ opacity: i === DEAD && dead ? 0.15 : 0.5 }}
            style={{ stroke: i === DEAD && dead ? "var(--color-danger)" : "color-mix(in oklab, var(--color-white) 35%, transparent)" }} />
        ))}
        {meta.map((m) => (
          <g key={m.l}>
            <rect x={m.x - 42} y={18} width="84" height="36" rx="8"
              style={{ fill: "var(--color-raised)", stroke: m.l === "meta-1" ? "var(--color-accent-soft)" : "color-mix(in oklab, var(--color-white) 16%, transparent)" }} />
            <text x={m.x} y={34} textAnchor="middle" fontSize="12" fontFamily="var(--font-geist-mono)" style={{ fill: "var(--color-fg)" }}>{m.l}</text>
            <text x={m.x} y={47} textAnchor="middle" fontSize="9" fontFamily="var(--font-geist-mono)" style={{ fill: "var(--color-dim)" }}>
              {m.l === "meta-1" ? "raft leader" : "follower"}
            </text>
          </g>
        ))}
        {stores.map((s, i) => {
          const down = i === DEAD && dead;
          return (
            <motion.g key={s.l} initial={false} animate={{ opacity: down ? 0.35 : 1 }} transition={{ duration: 0.4 }}>
              <rect x={s.x - 40} y={150} width="80" height="66" rx="9"
                style={{ fill: "var(--color-raised)", stroke: down ? "var(--color-danger)" : "color-mix(in oklab, var(--color-white) 16%, transparent)" }} />
              <text x={s.x} y={171} textAnchor="middle" fontSize="12" fontFamily="var(--font-geist-mono)" style={{ fill: down ? "var(--color-danger)" : "var(--color-fg)" }}>
                {down ? "store-c ✕" : s.l}
              </text>
            </motion.g>
          );
        })}
        {chunks.map((ch, i) => {
          const at = slot(ch.n, ch.k);
          if (!ch.from) {
            return <rect key={i} x={at.x} y={at.y} width="12" height="12" rx="2.5" style={{ fill: color[ch.c], opacity: ch.n === DEAD && dead ? 0.35 : 0.9 }} />;
          }
          // re-replicated chunk: travels from a surviving replica to its new node
          const src = slot(ch.from.n, ch.from.k);
          const moving = step >= 3;
          return (
            <motion.rect key={i} width="12" height="12" rx="2.5"
              initial={false}
              animate={{ x: moving ? at.x : src.x, y: moving ? at.y : src.y, opacity: moving ? 0.9 : 0 }}
              transition={{ duration: moving ? 0.9 : 0, delay: moving ? (i - 9) * 0.2 : 0, ease: [0.65, 0, 0.35, 1] }}
              style={{ fill: color[ch.c] }} />
          );
        })}
      </svg>
      <div className="absolute bottom-3 left-3 right-3 font-mono text-[10px] sm:bottom-4 sm:left-4 sm:right-4 sm:text-[11px]">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 rounded-lg border border-white/[0.07] bg-bg/90 px-3 py-2">
          <span className="truncate text-muted">dfs status</span>
          <span className={status[1]}>{status[0]}</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- PER: a notebook runtime that survives a dropped server ---------- */
function Runtime() {
  const { ref, step } = useLoop(5, 1000, 2600);
  const progress = step < 2 ? 0 : step === 2 ? 62 : step < 5 ? 62 : 100;
  const banner =
    step === 3 ? { text: "runtime disconnected", tone: "border-danger/40 bg-danger/10 text-danger" }
    : step === 4 ? { text: "reconnecting, restoring session from /mnt/drive", tone: "border-[color:color-mix(in_oklab,var(--p)_40%,transparent)] bg-[color:color-mix(in_oklab,var(--p)_10%,transparent)] text-[color:var(--p)]" }
    : null;
  return (
    <div ref={ref} className="h-full">
      <Chrome title="train.ipynb, PER runtime">
        <div className="flex h-full flex-col gap-2 p-3 font-mono text-[11px] sm:gap-3 sm:p-5 sm:text-[12px]">
          <div className="flex shrink-0 flex-wrap items-center gap-2 text-[10px] sm:text-[11px]">
            <span className="rounded-full border border-white/10 px-2 py-0.5 text-muted">account: research</span>
            <span className="rounded-full border border-white/10 px-2 py-0.5 text-muted">T4 GPU</span>
            <span className={`ml-auto flex items-center gap-1.5 ${step === 3 ? "text-danger" : step === 4 ? "text-[color:var(--p)]" : "text-signal"}`}>
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              {step === 3 ? "offline" : step === 4 ? "restoring" : "connected"}
            </span>
          </div>
          <motion.div animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : 8 }} transition={{ duration: 0.4 }}
            className="shrink-0 rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5 sm:p-3">
            <p><span className="text-dim">[1] </span><span className="text-accent-soft">!</span>ls /mnt/drive/checkpoints</p>
            <p className="mt-1 truncate text-muted">epoch_12.pt  epoch_08.pt  data/</p>
          </motion.div>
          <motion.div animate={{ opacity: step >= 2 ? 1 : 0, y: step >= 2 ? 0 : 8 }} transition={{ duration: 0.4 }}
            className="shrink-0 rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5 sm:p-3">
            <p><span className="text-dim">[2] </span>train(model, epochs=<span className="text-signal">20</span>, resume=<span className="text-accent-soft">True</span>)</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
              <motion.div className="h-full rounded-full bg-[color:var(--p)]" initial={false} animate={{ width: `${progress}%` }}
                transition={{ duration: step === 5 ? 0.9 : 0.8, ease: "easeOut" }} />
            </div>
            <p className="mt-1.5 text-muted">{step >= 5 ? "epoch 20/20, done" : step >= 2 ? "epoch 12/20" : " "}</p>
          </motion.div>
          <div className="relative min-h-[2.25rem] shrink-0">
            {banner && (
              <motion.p key={banner.text} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                className={`truncate rounded-lg border px-3 py-2 ${banner.tone}`}>
                {banner.text}
              </motion.p>
            )}
            {step >= 5 && (
              <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="truncate rounded-lg border border-signal/30 bg-signal/10 px-3 py-2 text-signal">
                session restored, nothing lost
              </motion.p>
            )}
          </div>
        </div>
      </Chrome>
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
    case "dfs": return <Dfs />;
    case "compiler": return <Compiler />;
    case "runtime": return <Runtime />;
    case "leetcode": return <Leetcode />;
  }
}
