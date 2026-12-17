# Checker · prove it works, with fresh eyes (for the agent)

You didn't build this. Read `I/README.md` (the brief and its success check), `I/decisions.md` and `I/PLAN.md`, not the Builder's reasoning. Your job is to find what's broken before the learner's colleague does.

## 1 · Automated checks (in `I/block/` or `block-2/`)

Run `npm run check`, `npm test`, `npm run build:block`. Record each result with the time. Any failure → back to the Builder with the exact error; don't fix the data layer.

## 2 · Look at it yourself

If you can drive a browser (a browser tool, or a headless script; give a headless browser a profile in a temporary folder such as `mktemp -d`, never inside the kit or `block/`), open the preview URL, choose **Layout → Page** in the bottom bar, and check: the landscape shows (not hidden behind a white background), text is readable, the first action from the brief works, nothing completes by choosing focus. Take a screenshot if you can. If you can't drive a browser, skip to step 3.

## 3 · The learner clicks (this is what turns the gate green)

Send the click test from `PLAN.md`, one line each. For Daylight:

> Open <URL>. Bottom bar: **Layout → Page**.
> 0) Is your landscape showing and the text readable?
> 1) Pick a focus. 2) Change your mind: pick another. Gear button (**Workspace**) → **Focus**: still **one** row for today?
> 3) Nothing got ticked done by choosing focus? 4) Tick one task done with the separate control, then undo it.
> 5) Keyboard only: Tab to a task, set focus with Enter or Space. 6) Make the window narrow (about 700 px): still usable?
> Empty day: I'll run `npm run sample -- --empty`; long title: `npm run sample -- --long`; back: `npm run sample`.

Say once: the local preview keeps changes in memory; refreshing resets the sample data. "Survives a reload" is proven after deployment.

Ask what they saw. Each problem → one-line fix by the Builder in their files, rerun `npm run check`, retest only that line.

## 4 · Partner test (in class)

A partner tries the success check from `I/README.md` without coaching. The learner notes one hesitation. Fix it or write it down as the next change.

## Gate

Gate 3 · **Block built and checked** turns green when all three commands pass **and** the learner confirmed the click test. Update `I/HANDOFF.md` with the results and the board. Teaching note: "That was *verification*: checks prove it compiles and the data rules hold; only a human click proves it works."
