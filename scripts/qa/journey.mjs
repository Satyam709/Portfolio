// journey: each dot should light exactly when the fill reaches it
import { chromium } from "playwright-core";
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome" });
const fails = [];
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage();
  await p.goto(process.argv[2], { waitUntil: "networkidle" });
  const top = await p.evaluate(() => document.querySelector("#journey ol").getBoundingClientRect().top + scrollY);
  for (let y = top - h; y < top + 1400; y += 90) {
    await p.evaluate((yy) => scrollTo(0, yy), y);
    await p.waitForTimeout(700);
    const r = await p.evaluate(() => {
      const wrap = document.querySelector("#journey ol").parentElement;
      const fill = wrap.querySelectorAll(":scope > span")[1].getBoundingClientRect();
      const mid = innerHeight / 2;
      return [...document.querySelectorAll("#journey [data-dot]")].map((d) => {
        const b = d.getBoundingClientRect();
        const c = b.top + b.height / 2;
        const lit = getComputedStyle(d).borderTopColor.includes("255, 163");
        // expected: lit once the dot is above the middle line (where the fill's tip is);
        // skip a small band around the line where the spring is still catching up
        const skip = Math.abs(c - mid) < 30;
        return { reached: c < mid, lit, skip, c: Math.round(c), fb: Math.round(fill.bottom) };
      });
    });
    r.forEach((d, i) => { if (!d.skip && d.reached !== d.lit) fails.push(`${w}x${h} y=${y} stop${i} reached=${d.reached} lit=${d.lit} dot=${d.c} fill=${d.fb}`); });
  }
}
await b.close();
console.log(fails.length ? fails.slice(0, 12).join("\n") : "journey sync OK");
console.log(fails.length, "mismatches");
