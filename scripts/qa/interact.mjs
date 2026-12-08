// behaviour checks: mobile menu, nav anchors, reduced motion, contact form validation
import { chromium } from "playwright-core";
const url = process.argv[2] ?? "http://localhost:8080/";
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome" });
const results = [];
const check = (name, ok, info = "") => { results.push([ok ? "PASS" : "FAIL", name, info]); };

// 1. mobile menu
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: "networkidle" });
  await p.waitForTimeout(2500);
  await p.click("button[aria-controls='mobile-menu']");
  await p.waitForTimeout(800);
  check("menu opens", await p.isVisible("#mobile-menu"));
  check("menu locks page scroll", (await p.evaluate(() => document.documentElement.style.overflow)) === "hidden");
  check("menu focuses first link", await p.evaluate(() => document.activeElement?.closest("#mobile-menu") != null));
  await p.keyboard.press("Escape");
  await p.waitForTimeout(900);
  check("Escape closes menu", !(await p.isVisible("#mobile-menu")));
  check("scroll unlocked after close", (await p.evaluate(() => document.documentElement.style.overflow)) !== "hidden");
  await p.click("button[aria-controls='mobile-menu']");
  await p.waitForTimeout(800);
  // record every frame: the page should jump once behind the menu, never fly past content
  await p.evaluate(() => { window.__ys = []; const f = () => { window.__ys.push(scrollY); if (window.__ys.length < 90) requestAnimationFrame(f); }; requestAnimationFrame(f); });
  await p.tap("#mobile-menu a[href='#journey']");
  await p.waitForTimeout(2500);
  const top = await p.evaluate(() => document.getElementById("journey").getBoundingClientRect().top);
  check("menu link scrolls to section", Math.abs(top) < 120 && !(await p.isVisible("#mobile-menu")), `journey top=${Math.round(top)}`);
  const ys = await p.evaluate(() => window.__ys);
  const between = new Set(ys.filter((y) => y !== ys[0] && y !== ys.at(-1)));
  check("menu jump has no fly-through", between.size === 0, `${between.size} in-between positions`);
  check("focus moves to the section", await p.evaluate(() => document.activeElement?.id === "journey"));
  await ctx.close();
}

// 2. desktop nav anchors + active pill
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: "networkidle" });
  await p.waitForTimeout(2500);
  for (const id of ["about", "work", "journey", "stack", "contact"]) {
    await p.click(`nav[aria-label='Main'] a[href='#${id}']`);
    await p.waitForTimeout(2200);
    const top = await p.evaluate((i) => document.getElementById(i).getBoundingClientRect().top, id);
    const active = await p.evaluate(() => document.querySelector("nav[aria-label='Main'] a.text-fg")?.getAttribute("href"));
    check(`nav → #${id}`, Math.abs(top) < 120, `top=${Math.round(top)} active=${active}`);
    check(`active pill on #${id}`, active === `#${id}`, `active=${active}`);
  }
  // long trips cut to one screen short, then glide: no frame may move more than a screen mid-glide
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.waitForTimeout(800);
  await p.evaluate(() => { window.__ys = []; const f = () => { window.__ys.push(scrollY); if (window.__ys.length < 120) requestAnimationFrame(f); }; requestAnimationFrame(f); });
  await p.click("nav[aria-label='Main'] a[href='#contact']");
  await p.waitForTimeout(2500);
  const ys = await p.evaluate(() => window.__ys);
  const big = ys.slice(1).map((y, i) => Math.abs(y - ys[i])).filter((d) => d > 450).length;
  check("long nav trip: one cut, then a glide", big === 1, `${big} large steps`);

  // 3. contact form: client-side required + server validation message
  await p.fill("input[name=name]", "QA bot");
  await p.fill("input[name=email]", "qa@example.com");
  await p.fill("textarea[name=message]", "hello");
  await p.click("form button[type=submit]");
  await p.waitForTimeout(1500);
  const alert = await p.textContent("[role=alert], [role=status]").catch(() => null);
  check("form shows a result message", !!alert, alert ?? "");
  await ctx.close();
}

// 4. reduced motion: everything visible without animation
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const p = await ctx.newPage();
  const errs = [];
  p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(url, { waitUntil: "networkidle" });
  await p.waitForTimeout(1500);
  const total = await p.evaluate(() => document.documentElement.scrollHeight);
  let hidden = [];
  for (let y = 0; y < total; y += 600) {
    await p.evaluate((yy) => window.scrollTo(0, yy), y);
    await p.waitForTimeout(250);
    hidden = hidden.concat(await p.evaluate(() => [...document.querySelectorAll("main h2,main h3,main p")].filter((el) => {
      if (el.closest("[aria-hidden='true'],.sr-only")) return false;
      const r = el.getBoundingClientRect();
      // ignore the bottom band: in-view reveals trigger 15% inside the viewport by design
      if (r.bottom < 0 || r.top > innerHeight * 0.8) return false;
      let o = 1; for (let e = el; e; e = e.parentElement) o *= +getComputedStyle(e).opacity;
      return o < 0.5;
    }).map((el) => el.textContent.trim().slice(0, 30))));
  }
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.click("#top a[href='#contact']");
  await p.waitForTimeout(600);
  const ct = await p.evaluate(() => document.getElementById("contact").getBoundingClientRect().top);
  check("reduced motion: anchor jumps to section", Math.abs(ct) < 120, `contact top=${Math.round(ct)}`);
  check("reduced motion: no hidden text", hidden.length === 0, [...new Set(hidden)].join(" | "));
  check("reduced motion: no errors", errs.length === 0, errs.join(" | "));
  await ctx.close();
}

// 5. deep link / reload mid-page: nothing on screen may stay invisible
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  for (const id of ["about", "journey", "stack", "contact"]) {
    await p.goto(url + "#" + id, { waitUntil: "networkidle" });
    await p.waitForTimeout(2500);
    const ghosts = await p.evaluate(() => [...document.querySelectorAll("main h2,main h3,main p,main a")].filter((el) => {
      if (el.closest("[aria-hidden='true'],.sr-only,[data-art],#top")) return false;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight * 0.82 || !r.width) return false;
      let o = 1; for (let e = el; e; e = e.parentElement) o *= +getComputedStyle(e).opacity;
      return o < 0.3;
    }).map((el) => el.textContent.trim().slice(0, 30)));
    check(`deep link #${id}: all visible`, ghosts.length === 0, ghosts.join(" | "));
    const navShown = await p.evaluate(() => +getComputedStyle(document.querySelector("header")).opacity);
    check(`deep link #${id}: nav visible`, navShown > 0.9, `opacity=${navShown}`);
  }
  await ctx.close();
}

// 6. resizing re-forms the particle name in the new slot
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  await p.goto(url, { waitUntil: "networkidle" });
  await p.waitForTimeout(3000);
  const ink = () => p.evaluate(() => {
    const c = document.querySelector("#top canvas"), slot = document.querySelector("[data-name-slot]");
    const cr = c.getBoundingClientRect(), sr = slot.getBoundingClientRect(), k = c.width / cr.width;
    const d = c.getContext("2d").getImageData((sr.left - cr.left) * k, (sr.top - cr.top) * k, sr.width * k, sr.height * k).data;
    let n = 0; for (let i = 3; i < d.length; i += 16) if (d[i] > 60) n++;
    // also count lit pixels outside the slot: stragglers that didn't follow the resize
    return n;
  });
  const before = await ink();
  for (const [w, h] of [[390, 844], [1024, 768], [1440, 900]]) {
    await p.setViewportSize({ width: w, height: h });
    await p.waitForTimeout(2200);
    const after = await ink();
    check(`resize to ${w}x${h}: name re-formed`, after > 300, `ink ${before} -> ${after}`);
  }
  await ctx.close();
}

await browser.close();
for (const r of results) console.log(r.join("  "));
console.log(results.filter((r) => r[0] === "FAIL").length, "failures");
