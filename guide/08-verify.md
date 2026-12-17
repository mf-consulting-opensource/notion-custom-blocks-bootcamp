# 8 · Verify: a human clicks it

**What you do:** try your build like a stranger would. Then let a partner try it without help.

**Agent:**

1. Give the preview link and how to see it full size: "Open <shell URL>. Bottom bar: **Layout → Page**."
2. Click test (from `my-project/data-map.md`), one line each:
   - the landscape is visible and the text readable on it
   - pick a focus → it shows as today's focus
   - change it → the new one shows; gear button (**Workspace**) → **Focus** still has **one** row for today
   - nothing got ticked done by choosing focus
   - complete one task with the separate control, then undo it
   - keyboard only: Tab to a task, set focus with Enter or Space
   - narrow the window to about 700 px: still usable
   - empty day: while the preview runs, `npm run sample -- --empty` (it reloads by itself); back with `npm run sample`
   - long title: `npm run sample -- --long`
3. Explain once: the local preview keeps changes in memory; refreshing the browser resets the sample data. "Survives a reload" is checked for real only after deployment (step 10).
4. Ask the learner what they saw. Fix only what they report, in their files, and rerun `npm run check`.
5. **Partner test (second room):** a partner tries "find today's tasks, pick one, switch focus" without coaching. The learner notes one hesitation. Fix it or write it down as the next change.
6. Record in HANDOFF.md: checks with results and times, what the human confirmed, open issues. Next: compare.

**Teaching note:** this is *verification*: automated checks prove it compiles and the data rules hold; only a human click proves it works.
