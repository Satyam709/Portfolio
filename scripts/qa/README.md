# QA scripts

Browser checks for the site. Start the app first (`pnpm build && pnpm start`), then run `pnpm qa`.
Set `CHROME_PATH` if Chrome isn't at `/usr/bin/google-chrome`.

- `interact.mjs`: mobile menu (opens, locks scroll, focus, Escape), nav links and the active-section highlight, contact form message,
  reduced motion (nothing hidden, no errors), deep links to each section, and the particle name re-forming after a resize.
- `journey.mjs`: each timeline stop lights exactly when the filling line reaches it.
- `qa.mjs`: sweeps 12 viewports from 320×640 to 2560×1440. Checks that the particle name rendered, flags elements sticking out of the
  screen, content cut off by `overflow: hidden`, text stuck invisible after an animation, and console errors. Saves screenshots
  of every section to `./qa-output`. Pass a viewport as the third argument to run one, e.g. `node scripts/qa/qa.mjs <url> ./out 390x844`.
