"use client";

import { useEffect, useState } from "react";

/**
 * Preview control for comparing themes on the live site. Temporary: once a theme is
 * chosen it becomes the default in globals.css and this goes away.
 */
export const THEMES = [
  { id: "nebula", name: "Nebula", bg: "#07070b", ink: "#9a88f0" },
  { id: "graphite", name: "Graphite", bg: "#161718", ink: "#ff8a1f" },
  { id: "blueprint", name: "Blueprint", bg: "#0c1a2c", ink: "#8adcff" },
  { id: "paper", name: "Paper", bg: "#ecedea", ink: "#2340d9" },
] as const;

/** Runs before first paint (inlined in <head>) so the page never flashes the wrong theme. */
export const themeBootScript = `try{var q=new URLSearchParams(location.search).get("theme"),t=q||localStorage.getItem("theme");if(q)localStorage.setItem("theme",q);if(t&&t!=="nebula")document.documentElement.dataset.theme=t}catch(e){}`;

export function applyTheme(id: string) {
  const html = document.documentElement;
  if (id === "nebula") delete html.dataset.theme;
  else html.dataset.theme = id;
  try { localStorage.setItem("theme", id); } catch {}
  const url = new URL(location.href);
  url.searchParams.set("theme", id);
  history.replaceState(null, "", url);
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  const t = THEMES.find((x) => x.id === id);
  if (meta && t) meta.content = t.bg;
  window.dispatchEvent(new Event("themechange"));
}

export default function ThemePicker() {
  const [current, setCurrent] = useState<string>("nebula");
  useEffect(() => setCurrent(document.documentElement.dataset.theme ?? "nebula"), []);

  return (
    <div
      role="radiogroup"
      aria-label="Preview theme"
      className="fixed bottom-4 left-4 z-40 flex items-center gap-1 rounded-full border border-white/10 bg-raised/90 p-1 shadow-[0_8px_30px_-8px_rgba(0,0,0,.5)] backdrop-blur"
    >
      {THEMES.map((t) => {
        const on = current === t.id;
        return (
          <button
            key={t.id}
            role="radio"
            aria-checked={on}
            onClick={() => { applyTheme(t.id); setCurrent(t.id); }}
            className={`flex items-center gap-2 rounded-full px-2 py-1.5 text-xs font-medium transition-colors sm:px-3 ${
              on ? "bg-white/10 text-fg" : "text-muted hover:text-fg"
            }`}
          >
            <span
              aria-hidden
              className="grid h-4 w-4 place-items-center rounded-full ring-1 ring-white/25"
              style={{ background: t.bg }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: t.ink }} />
            </span>
            <span className={on ? "" : "max-sm:sr-only"}>{t.name}</span>
          </button>
        );
      })}
    </div>
  );
}
