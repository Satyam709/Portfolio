// QA sweep for the portfolio: overflow, clipped content, console errors, screenshots.
// usage: node qa.mjs <url> <outDir> [onlyViewport e.g. 390x844]
import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";

const url = process.argv[2] ?? "http://localhost:8080/";
const out = process.argv[3] ?? "./shots";
const only = process.argv[4];
fs.mkdirSync(out, { recursive: true });

const viewports = [
  [320, 640, true], [375, 667, true], [390, 844, true], [430, 932, true],
  [844, 390, true], [768, 1024, true], [1024, 768, false], [1280, 800, false],
  [1366, 768, false], [1440, 900, false], [1920, 1080, false], [2560, 1440, false],
].filter(([w, h]) => !only || only === `${w}x${h}`);

const sections = ["top", "about", "work", "journey", "stack", "contact"];

// runs in the page: find things that stick out of the viewport without being clipped,
// and boxes whose content is cut off by overflow:hidden
const probe = () => {
  const vw = document.documentElement.clientWidth;
  const sel = (el) => {
    const parts = [];
    for (let e = el; e && e !== document.body && parts.length < 4; e = e.parentElement) {
      let s = e.tagName.toLowerCase();
      if (e.id) s += "#" + e.id;
      else if (typeof e.className === "string" && e.className) s += "." + e.className.split(/\s+/).slice(0, 2).join(".");
      parts.unshift(s);
    }
    return parts.join(" > ");
  };
  const clippedBy = (el) => {
    for (let a = el.parentElement; a && a !== document.documentElement; a = a.parentElement) {
      const cs = getComputedStyle(a);
      if (a === document.body) return null;
      if (/(hidden|clip|auto|scroll)/.test(cs.overflowX + cs.overflow)) {
        const r = a.getBoundingClientRect();
        if (r.left >= -1 && r.right <= vw + 1) return a;
      }
    }
    return null;
  };
  const sticking = [];
  const cut = [];
  for (const el of document.body.querySelectorAll("*")) {
    if (el.closest(".grain,script,style,svg,canvas,[data-qa-ignore]")) continue;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    if ((r.right > vw + 1 || r.left < -1) && !clippedBy(el) && cs.position !== "fixed") {
      sticking.push({ el: sel(el), left: Math.round(r.left), right: Math.round(r.right), text: (el.textContent || "").trim().slice(0, 40) });
    }
    if (/(hidden|clip)/.test(cs.overflowX + cs.overflowY) && !el.closest("[aria-hidden='true']")) {
      const dx = el.scrollWidth - el.clientWidth, dy = el.scrollHeight - el.clientHeight;
      if ((dx > 3 || dy > 3) && el.clientHeight > 0) {
        cut.push({ el: sel(el), dx, dy, text: (el.textContent || "").trim().slice(0, 50) });
      }
    }
  }
  // de-duplicate: keep the outermost offender for each cluster
  const uniq = (arr) => arr.filter((x, i) => !arr.some((y, j) => j < i && x.el.startsWith(y.el)));
  return { sticking: uniq(sticking).slice(0, 15), cut: uniq(cut).slice(0, 15) };
};

// how many lit pixels the particle canvas has inside the name slot
const nameInk = () => {
  const c = document.querySelector("#top canvas");
  const slot = document.querySelector("[data-name-slot]");
  if (!c || !slot) return -1;
  const ctx = c.getContext("2d");
  const cr = c.getBoundingClientRect(), sr = slot.getBoundingClientRect();
  const k = c.width / cr.width;
  const d = ctx.getImageData((sr.left - cr.left) * k, (sr.top - cr.top) * k, sr.width * k, sr.height * k).data;
  let n = 0;
  for (let i = 3; i < d.length; i += 16) if (d[i] > 60) n++;
  return n;
};
// text that is on screen but stuck transparent: an animation that never finished
const ghosts = () => {
  const out = [];
  for (const el of document.querySelectorAll("main h1,main h2,main h3,main p,main li,main a,main button,main dt,main dd")) {
    // sketches dim parts on purpose; the hero fades out on scroll on purpose
    if (el.closest("[aria-hidden='true'],.sr-only,[data-art]")) continue;
    if (scrollY > 0 && el.closest("#top")) continue;
    const r = el.getBoundingClientRect();
    // reveals trigger once an element is past the bottom 15% band, by design
    if (r.bottom < 0 || r.top > innerHeight * 0.82 || r.width === 0) continue;
    let o = 1;
    for (let e = el; e; e = e.parentElement) o *= +getComputedStyle(e).opacity;
    if (o < 0.3 && (el.textContent || "").trim()) out.push(`${el.tagName} "${el.textContent.trim().slice(0, 30)}" opacity=${o.toFixed(2)}`);
  }
  return out;
};

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome", args: ["--disable-gpu-sandbox"] });
const report = {};

for (const [w, h, touch] of viewports) {
  const key = `${w}x${h}`;
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: touch, isMobile: touch && w < 1000, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => (m.type() === "error" || m.type() === "warning") && errors.push(`${m.type()}: ${m.text().slice(0, 200)}`));
  page.on("pageerror", (e) => errors.push("pageerror: " + e.message));
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(3500);
  await page.screenshot({ path: path.join(out, `${key}-0-hero.png`) });
  const ink = await page.evaluate(nameInk);
  const ghostList = new Set();

  // walk down the page so every in-view animation fires, probing as we go
  const issues = { sticking: new Map(), cut: new Map() };
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += Math.round(h * 0.6)) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(350);
    const r = await page.evaluate(probe);
    r.sticking.forEach((s) => issues.sticking.set(s.el, { ...s, at: y }));
    r.cut.forEach((s) => issues.cut.set(s.el, { ...s, at: y }));
    // give reveals time, then look for text still invisible
    await page.waitForTimeout(900);
    (await page.evaluate(ghosts)).forEach((g) => ghostList.add(`@${y} ${g}`));
  }

  // section screenshots, after animations settle
  for (const [i, id] of sections.entries()) {
    await page.evaluate((sid) => {
      const el = document.getElementById(sid);
      window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + (sid === "top" ? 0 : 40));
    }, id);
    await page.waitForTimeout(1800);
    await page.screenshot({ path: path.join(out, `${key}-${i + 1}-${id}.png`) });
  }
  // a few frames through the project stack
  const work = await page.evaluate(() => { const el = document.getElementById("work"); return { top: el.offsetTop, h: el.offsetHeight }; });
  for (const f of [0.3, 0.55, 0.8]) {
    await page.evaluate((yy) => window.scrollTo(0, yy), Math.round(work.top + work.h * f));
    await page.waitForTimeout(1500);
    await page.screenshot({ path: path.join(out, `${key}-3w-${Math.round(f * 100)}.png`) });
  }

  const docW = await page.evaluate(() => [document.documentElement.scrollWidth, document.body.scrollWidth, innerWidth]);
  report[key] = { docW, ink, ghosts: [...ghostList], errors: [...new Set(errors)], sticking: [...issues.sticking.values()], cut: [...issues.cut.values()] };
  await ctx.close();
  console.log(key, "nameInk:", ink, "ghosts:", ghostList.size, "sticking:", report[key].sticking.length, "cut:", report[key].cut.length, "errors:", report[key].errors.length);
}

fs.writeFileSync(path.join(out, "report.json"), JSON.stringify(report, null, 2));
await browser.close();
