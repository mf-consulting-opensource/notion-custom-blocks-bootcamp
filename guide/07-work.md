# 7 · Work: build it on the Worker starter

**What you do:** let the agent port your chosen design. Watch, or take a break; it will tell you when to click.

**Agent:**

1. If `my-project/app/` exists, don't overwrite it: continue in it if HANDOFF.md says it is yours, or create `my-project/app-2/`.
2. Copy the starter (macOS/Linux: `rsync -a --exclude node_modules --exclude data --exclude .dev-shell --exclude dist --exclude html starter/ my-project/app/`; Windows: `robocopy starter my-project\app /E /XD node_modules data .dev-shell dist html`). Copy the chosen landscape's two WebP files into `my-project/app/blocks/my-day/scene/`.
3. `npm install --no-audit --no-fund` in `my-project/app/` (start it while you read).
4. Read `blocks/my-day/src/useDay.ts` (API in its header) and `scene.ts`. Read the chosen version in `my-project/prototypes/prototypes.html` and `my-project/design-rules.md`.
5. Port the design into `App.tsx` + `styles.css` (+ small components). Follow the design rules; when the rules and your taste differ, the rules win. Keep the prototypes untouched.
6. If the learner wants their own name in the greeting, set `NAME` in `blocks/my-day/src/config.ts`.
7. Requirements that always apply: focus never completes; completing is separate and undoable; empty day; loading / `day.failure` / `day.notice`; real buttons, visible keyboard focus; long titles wrap; readable over the picture; no network requests, no new packages, system fonts. The landscape must actually show in the preview (see the note in `styles.css`).
8. Run `npm run check`, `npm test`, `npm run build:block` until they pass. Never edit the data layer to make a check pass; report it instead.
9. Start the preview **as a background process** (as in `guide/demo.md` step 3.7; never chained in the foreground): `npm run dev`. Continue with step 8.
