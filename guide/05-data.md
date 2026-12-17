# 5 · Data: what has to survive a reload?

**What you do:** decide what your design needs to remember, then see how that fits the two Notion databases we provide.

**Agent:**

1. **Ask before revealing.** "In your design, what must still be there tomorrow or after a reload, and what can just live on screen?" Let the learner list things (focus, done ticks, which version of the screen, scroll position…). Gently sort: survives (stored in Notion) vs on screen only.
2. **Reveal the contract** — keep it to this, no property dump:
   - **Tasks** (existing Notion database, shared with other blocks): one row per task. The page reads title, status, day, area, next step, order. It writes **Status** (Done / Not started) and **Completed at** when you complete or undo.
   - **Focus** (one row per day): **Day key** `YYYY-MM-DD` finds today's row; **Task** is a one-way relation to the chosen task; **Set at** when it was chosen. Choosing again the same day **updates the same row** — no new row. Tasks gets no new property.
   - Changing focus touches **only** Focus. Completing touches **only** that task's row. They are deliberately separate.
   Full detail, only if asked: `starter/src/manifest.ts` and `finish/README.md`.
3. **Trace one click together:** "You pick *Review the Fernhill homepage*. Which row changes? In which database? What does a colleague see in the Tasks table?" Then: "You change your mind. New row or same row?" Then: "Tomorrow?" (new day key → new row; yesterday's stays as history).
4. **Check the design fits.** Anything their design wants to remember that has no home (e.g. "snoozed" tasks, a mood)? Options: drop it, keep it on screen only, or note it as a schema change for later (follow-up, not today — only the supplied schema is guaranteed).
5. Write `my-project/data-map.md`: a table of UI action → what changes (database · property · new or same row) → what stays native in Notion. Include three edge cases to test: no tasks today, changing the choice, a second visit the same day.
6. Update HANDOFF.md, next: plan.

No automatic discovery of company databases. If they want to use their own databases, that's `finish/adapt-existing.md`, after class.
