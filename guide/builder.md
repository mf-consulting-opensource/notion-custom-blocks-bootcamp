# Builder · the chosen design on the Worker starter (for the agent)

The learner's yes to the plan is the yes for everything in this file (copy, local `npm install`, build, checks, preview). Don't ask again, and don't ask about Notion here.

Input: `I/PLAN.md`, `I/decisions.md` (chosen variant, design rules, data mapping), the chosen prototype in `I/prototypes/`, and `BRAND.md` / `DESIGN.md` at the kit root if they exist. Read all of them before writing UI. When the design rules and your taste differ, the rules win.

## Daylight-shaped (Tasks + Focus): the guaranteed path

1. Target folder: `I/block/`. If it already holds a build (for example the demo), don't overwrite: use `I/block-2/` and say so.
2. Copy the starter without packages or local data:
   - macOS/Linux: `rsync -a --exclude node_modules --exclude data --exclude .dev-shell --exclude dist --exclude html starter/ I/block/`
   - Windows: `robocopy starter I\block /E /XD node_modules data .dev-shell dist html`
3. Copy the chosen landscape's two WebP files (`assets/landscapes/<key>-1280.webp`, `-2560.webp`) into `I/block/blocks/my-day/scene/`.
4. Start `npm install --no-audit --no-fund` in `I/block/` while you read. Check `node -v` in your own shell (22.18 or newer).
5. Read `blocks/my-day/src/useDay.ts` (API in its header) and `scene.ts`.
6. Port the chosen prototype into `App.tsx` + `styles.css` (+ small components next to them). Mapping: `SAMPLE.tasks` → `day.todayTasks` / `day.week`; `FocusStore.choose` → `day.chooseFocus`; `FocusStore.get` → `day.focus`; done toggle → `day.complete` / `day.reopen`.
7. Learner's name in the greeting: set `NAME` in `blocks/my-day/src/config.ts`. Their time zone: `ZONE` there.
8. Always: focus never completes; completing is separate and undoable; empty day; loading / `day.failure` / `day.notice`; real buttons and visible keyboard focus; long titles wrap; readable over the picture; works from 700 px; no network, no new packages, system fonts. The landscape must actually show (read the note at the top of `styles.css`: no `z-index: -1` backdrop).
9. Run `npm run check`, `npm test`, `npm run build:block` until they pass. Never edit the data layer (`useDay.ts`, `tasks.ts`, `focusStore.ts`, `focus.ts`, `task.ts`, `day.ts`, `dates.ts`, `session.ts`, `manifest.ts`) to make a check pass; report it instead.
10. Start the preview **detached**, so it outlives your own background tasks (agent background tasks can be killed after about 10 minutes, and the learner's preview would vanish): macOS/Linux `nohup npm run dev > preview.log 2>&1 &`, Windows `Start-Process npm -ArgumentList 'run','dev' -RedirectStandardOutput preview.log -WindowStyle Hidden`. Don't use your app's background-task feature for it. Read its URL from `preview.log`.

Record in `I/HANDOFF.md`: files written, check results with times, preview URL command. Then hand over to the Checker.

## Own data shape (the scheduler, or an own idea)

Harder, and slower; say so. Keep the starter's structure and copy it as above, then:

1. In `src/manifest.ts`, declare the data sources the data fit agreed (one entry per function, properties by key with display names). Keep keys stable; names can change later.
2. Rename the block: folder `blocks/<key>/`, `customBlock("<key>", …)` in `src/index.ts`, `CAPABILITY` in `scripts/setup.mjs`, paths in `package.json` scripts.
3. Write a small data hook in the style of `useDay.ts`: read rows with the SDK, optimistic writes, a `failure` and `notice`. Unit-test the pure parts (like `test/focus.test.ts`).
4. Replace `scripts/sample.mjs` data with fictional rows for the new shape, so `npm run dev` previews it locally.
5. Adapt `scripts/setup.mjs` to create or check the new databases (it already handles "create on a page", "use an existing one" and `--check`).
6. Same checks and background preview as above.

If this can't be finished in the time you have, stop at the last passing check, keep the HTML prototype as the working version, and write in HANDOFF.md exactly what's missing. The public social scheduler (`scheduler/README.md`) shows a complete Worker for that shape; read it, don't copy it over the learner's work.
