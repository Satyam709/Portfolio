"use client";

import { useEffect, useState } from "react";

const THEMES = {
  nebula: { name: "Nebula", bg: "#07070b" },
  graphite: { name: "Graphite", bg: "#161718" },
} as const;
type Theme = keyof typeof THEMES;

/** Runs before first paint (inlined in <head>) so the page never flashes the wrong theme. */
export const themeBootScript = `try{var q=new URLSearchParams(location.search).get("theme"),t=q||localStorage.getItem("theme");if(q)localStorage.setItem("theme",q);if(t==="graphite")document.documentElement.dataset.theme=t}catch(e){}`;

function apply(id: Theme) {
  const html = document.documentElement;
  if (id === "nebula") delete html.dataset.theme;
  else html.dataset.theme = id;
  try { localStorage.setItem("theme", id); } catch {}
  const url = new URL(location.href);
  if (url.searchParams.has("theme")) {
    url.searchParams.delete("theme");
    history.replaceState(null, "", url);
  }
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute("content", THEMES[id].bg);
  window.dispatchEvent(new Event("themechange"));
}

/** Swaps between the two themes. The swatch shows the theme you'd switch to. */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>("nebula");
  useEffect(() => setTheme(document.documentElement.dataset.theme === "graphite" ? "graphite" : "nebula"), []);
  const next: Theme = theme === "nebula" ? "graphite" : "nebula";
  return (
    <button
      type="button"
      onClick={() => { apply(next); setTheme(next); }}
      aria-label={`Switch to ${THEMES[next].name} theme`}
      title={`Switch to ${THEMES[next].name} theme`}
      className={`grid h-10 w-10 place-items-center rounded-lg text-muted transition-colors hover:bg-white/5 hover:text-fg ${className}`}
    >
      <span aria-hidden className="theme-swatch h-4 w-4 rounded-full ring-1 ring-white/25 transition-transform duration-300 hover:rotate-180" />
    </button>
  );
}
