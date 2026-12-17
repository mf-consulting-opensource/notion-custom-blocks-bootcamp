# 6 · Plan one observable change

**What you do:** agree, in a few lines, what will change, how you'll know it works, and how to undo it.

**Agent:** write `my-project/PLAN.md` and show it. Keep it under 15 lines.

- **Change:** "Port <chosen version> from `prototypes.html` onto the Worker starter, in `my-project/app/`." One observable outcome, e.g. "In the local preview I can pick and change today's focus in my design."
- **Where:** copy `starter/` → `my-project/app/` (without `node_modules`, `data`, `.dev-shell`, `dist`, `html`). Change only `blocks/my-day/src/App.tsx`, `styles.css`, new component files next to them, and `blocks/my-day/scene/` (the chosen picture). The data layer (`useDay.ts` and what it uses) stays as is.
- **Mapping:** prototype → starter: `SAMPLE.tasks` → `day.todayTasks` / `day.week`; `FocusStore.choose` → `day.chooseFocus`; `FocusStore.get` → `day.focus`; status toggle → `day.complete` / `day.reopen`.
- **Checks:** `npm run check`, `npm test`, `npm run build:block`; click test from `my-project/data-map.md` (pick, change, empty day, no accidental completion); keyboard; 700 px width.
- **Rollback:** delete `my-project/app/`. The prototypes stay untouched.
- **If time runs short:** stop after the check that passes, test the HTML prototype instead, and record "Worker port incomplete: <what's missing>" in HANDOFF.md.

Ask the learner to confirm the plan, especially that the chosen design is right. Update HANDOFF.md, next: work.

**Teaching note:** this is *planning*: one change you can observe, the test, the way back.
