"use client";

import { useEffect, useRef } from "react";
import type { IconType } from "react-icons";
import {
  SiGo, SiTypescript, SiJavascript, SiOpenjdk, SiCplusplus, SiPython, SiReact, SiNextdotjs, SiNodedotjs,
  SiExpress, SiTailwindcss, SiPostgresql, SiMongodb, SiRedis, SiElasticsearch, SiDocker, SiKubernetes,
  SiPrometheus, SiGrafana, SiGit, SiLinux, SiGithubactions,
} from "react-icons/si";
import { TbApi, TbBrandAws, TbBrandAzure, TbBrandPowershell, TbDatabase } from "react-icons/tb";
import { CONTAINER, H2, SECTION_Y, SectionLabel, WordReveal } from "./motion";

type Tech = { name: string; Icon: IconType; color: string };

// in the order they matter to the work: systems first, frontend last
const groups: { title: string; items: Tech[] }[] = [
  {
    title: "Languages",
    items: [
      { name: "Go", Icon: SiGo, color: "#00ADD8" },
      { name: "C++", Icon: SiCplusplus, color: "#659AD2" },
      { name: "Java", Icon: SiOpenjdk, color: "#E76F00" },
      { name: "Python", Icon: SiPython, color: "#3776AB" },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
      { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
      { name: "SQL", Icon: TbDatabase, color: "#9a88f0" },
      { name: "PowerShell", Icon: TbBrandPowershell, color: "#5391FE" },
    ],
  },
  {
    title: "Backend and data",
    items: [
      { name: "gRPC", Icon: TbApi, color: "#2fd3c4" },
      { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express", Icon: SiExpress, color: "#ffffff" },
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
      { name: "Redis", Icon: SiRedis, color: "#FF4438" },
      { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
      { name: "Elasticsearch", Icon: SiElasticsearch, color: "#00BFB3" },
    ],
  },
  {
    title: "Infrastructure",
    items: [
      { name: "Docker", Icon: SiDocker, color: "#2496ED" },
      { name: "Kubernetes", Icon: SiKubernetes, color: "#326CE5" },
      { name: "Linux", Icon: SiLinux, color: "#FCC624" },
      { name: "CI/CD", Icon: SiGithubactions, color: "#2088FF" },
      { name: "AWS", Icon: TbBrandAws, color: "#FF9900" },
      { name: "Azure", Icon: TbBrandAzure, color: "#0089D6" },
      { name: "Prometheus", Icon: SiPrometheus, color: "#E6522C" },
      { name: "Grafana", Icon: SiGrafana, color: "#F46800" },
      { name: "Git", Icon: SiGit, color: "#F05032" },
    ],
  },
  {
    title: "Frontend",
    items: [
      { name: "React", Icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", Icon: SiNextdotjs, color: "#ffffff" },
      { name: "Tailwind", Icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },
];

const all = groups.flatMap((g) => g.items);

/** A sphere of logos that turns on its own and follows the cursor when you reach for it. */
function Sphere() {
  const wrap = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const el = wrap.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = all.length;
    // even spread over the sphere (Fibonacci lattice)
    const pts = all.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = i * Math.PI * (3 - Math.sqrt(5));
      return { x: Math.cos(th) * r, y, z: Math.sin(th) * r };
    });

    let ax = 0.0016, ay = 0.0032; // rotation speed
    let tx = ax, ty = ay;
    let rotX = 0.3, rotY = 0;
    let raf = 0;
    let visible = true;

    const render = () => {
      const small = el.clientWidth < 460;
      const R = el.clientWidth * (small ? 0.36 : 0.4);
      const k = small ? 0.74 : 1;
      const cx = Math.cos(rotX), sx = Math.sin(rotX), cy = Math.cos(rotY), sy = Math.sin(rotY);
      pts.forEach((p, i) => {
        // rotate around Y then X
        const x1 = p.x * cy + p.z * sy;
        const z1 = -p.x * sy + p.z * cy;
        const y2 = p.y * cx - z1 * sx;
        const z2 = p.y * sx + z1 * cx;
        const depth = (z2 + 1) / 2; // 0 back .. 1 front
        const node = items.current[i];
        if (!node) return;
        node.style.transform = `translate(-50%, -50%) translate3d(${x1 * R}px, ${y2 * R}px, 0) scale(${(0.55 + depth * 0.6) * k})`;
        node.style.opacity = String(0.18 + depth * 0.82);
        node.style.zIndex = String(Math.round(depth * 100));
        node.style.filter = depth < 0.35 ? `blur(${(0.35 - depth) * 5}px)` : "none";
      });
    };

    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      ax += (tx - ax) * 0.05;
      ay += (ty - ay) * 0.05;
      rotX += ax;
      rotY += ay;
      render();
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      ty = nx * 0.03;
      tx = -ny * 0.03;
    };
    const onLeave = () => { tx = 0.0016; ty = 0.0032; };

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    render();
    if (!reduce) {
      raf = requestAnimationFrame(loop);
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
    }
    const onResize = () => render();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div ref={wrap} aria-hidden className="relative mx-auto aspect-square w-full max-w-[560px] touch-pan-y">
      <div className="glow absolute inset-[2%] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-accent)_18%,transparent),transparent)]" />
      <div className="absolute inset-[8%] rounded-full border border-white/[0.05]" />
      <div className="absolute inset-[22%] rounded-full border border-dashed border-white/[0.06]" />
      {all.map((t, i) => (
        <div
          key={t.name}
          ref={(n) => { items.current[i] = n; }}
          className="absolute left-1/2 top-1/2 flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-raised/95 px-3 py-1.5 text-sm will-change-transform"
        >
          <t.Icon style={{ color: `var(--logo-color, ${t.color})` }} className="text-base" />
          {t.name}
        </div>
      ))}
    </div>
  );
}

export default function Stack() {
  return (
    <section id="stack" className={`relative overflow-hidden ${SECTION_Y}`}>
      <div className={`${CONTAINER} grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]`}>
        <div>
          <SectionLabel>stack</SectionLabel>
          <WordReveal text="The tools I reach for" className={H2} />
          <p className="mt-6 max-w-md text-muted">
            <span className="[@media(hover:none)]:hidden">Point at the sphere to steer it.</span>
            <span className="hidden [@media(hover:none)]:inline">Drag sideways across the sphere to spin it.</span>
          </p>
          <dl className="mt-10 space-y-6">
            {groups.map((g) => (
              <div key={g.title} className="grid gap-2 border-t border-white/[0.07] pt-5 sm:grid-cols-[9rem_1fr]">
                <dt className="font-mono text-sm text-signal">{g.title.toLowerCase()}</dt>
                <dd className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
                  {g.items.map((t) => (
                    <span key={t.name} className="inline-flex items-center gap-1.5 transition-colors hover:text-fg">
                      <t.Icon style={{ color: `var(--logo-color, ${t.color})` }} /> {t.name}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <Sphere />
      </div>

      {/* marquee of the same tools, as a quiet divider into contact */}
      <div aria-hidden className="mt-24 overflow-hidden border-y border-white/[0.06] py-6 [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <div className="marquee">
          {[...all, ...all].map((t, i) => (
            <span key={i} className="flex items-center gap-3 font-display text-3xl font-semibold text-white/20 sm:text-4xl">
              <t.Icon className="text-2xl" /> {t.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
