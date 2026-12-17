# Rescue checkpoints

Use these only when the recovery ladder (`guide/recovery.md`) says so, and only when the learner asks. Copy into the learner's own folder; never overwrite their work without keeping a copy. They are functional and deliberately unstyled: they prove the mechanics, the design stays the learner's.

| Stuck at | Checkpoint | Copy to |
|---|---|---|
| Prototype won't work, or no time left | `html-unstyled/focus.html` — pick, change, complete, undo, empty day (`?empty`), focus survives reload via localStorage | `initiatives/<name>/prototypes/rescue-focus.html`, next to copies of `starter/html/sample-data.js` and `focus-store.js`; set the two script paths to just the file names |
| Worker build: data never shows or focus never changes | `worker-unstyled/App.tsx` — the whole data round trip on the starter, unstyled | `initiatives/<name>/block/blocks/my-day/src/App.tsx` (save theirs as `App.mine.tsx` first) |
| Data layer broken (`tasks.ts`, `focusStore.ts`… edited) | the originals in `starter/blocks/my-day/src/` | same file names in their app |
| `npm install` impossible | continue with the HTML prototype; record "Worker port missing" in HANDOFF.md | — |

Last resort, for the instructor: a verified sample-mode build of the public Daylight example (see `compare/README.md`) to demonstrate on screen. Never hand it to a learner as their own work.
