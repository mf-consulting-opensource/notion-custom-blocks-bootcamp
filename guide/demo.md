# Demo mode · your own Daylight in one go (for the agent)

The learner watches the whole loop once, quickly: three questions, an automatic plan, a personal working build in local sample mode. No prototype step, no design debate. While you work, the instructor is explaining what happens under the hood, so **do not ask the learner anything after the three questions** unless you are blocked. Target: answers in by minute 3, working preview by minute 15.

Read `guide/START.md` ground rules once. Then follow this file exactly. Do not read other guide files, do not explore the repository, do not look up the public Daylight example.

## 1 · Three questions (one message)

Check first: if `my-project/demo/answers.md` exists, a demo was already started. Tell the learner, show the answers and ask whether to continue that build or start `my-project/demo-2/`.

Otherwise send this message, nearly word for word, then wait:

> Let's build your own Daylight: a start page for your day in Notion. Three quick questions — reply with letters, or just say "defaults".
>
> **1. Your picture and your name.** Which landscape? Open `assets/landscapes/index.html` in your browser to see them: Fjord at first light · Alpine lake · Dune ridge at golden hour · Misty beech forest · Coastal cliffs · Terraced hills at dusk · Frozen lake under aurora · Lavender hills at sunrise. And what first name should greet you? *(Default: Alpine lake, no name.)*
>
> **2. What do you see first when you open it?**
> A) One big thing — today's focus, front and centre, the list tucked away
> B) The list — today's tasks right away, the focus highlighted inside it
> C) Calm first — landscape, greeting and time; tasks only when you ask
> *(Default: A)*
>
> **3. How do you pick or change your focus?**
> A) Click any task to make it the focus
> B) Three suggestion cards, plus "something else" for the full list
> C) Keyboard-friendly — arrow keys move through tasks, Enter sets the focus
> *(Default: B)*
>
> Optional: one word for the feel (calm, bold, playful…).

Accept free text too. Map it to the nearest option and say which. Do not ask follow-up questions; fill gaps with the defaults.

## 2 · Save the answers and the plan (no confirmation)

Create `my-project/demo/` (or `demo-2/`…). Write `answers.md` with the three answers in the learner's words plus the mapped option letters.

Write `PLAN.md`, short, and show it to the learner in chat in five lines or fewer:

- **Change:** a start page that shows <their first view> over <their landscape>, greeting <name>, where they pick focus by <their method>.
- **Keeps:** the starter's data layer (Tasks and Focus) untouched; only `App.tsx`, `styles.css` and the picture change.
- **Checks:** `npm run check`, `npm test`, `npm run build:block`, then the human click test below.
- **Click test:** pick a focus, change it to another task, confirm nothing got ticked done; tick one task done separately; check the empty day.
- **Rollback:** delete `my-project/demo/app/` — nothing else changed.

Then say: "Building now — follow along with the instructor; I'll tell you when it's ready to click." and continue immediately.

## 3 · Build

Run these from the repository root. Use the learner's OS shell; on Windows use PowerShell equivalents.

1. Copy the starter without its installed packages or local data into `my-project/demo/app/`:
   - macOS/Linux: `rsync -a --exclude node_modules --exclude data --exclude .dev-shell --exclude dist --exclude html starter/ my-project/demo/app/` (or `cp -R starter my-project/demo/app` and delete those folders if rsync is missing)
   - Windows PowerShell: `robocopy starter my-project\demo\app /E /XD node_modules data .dev-shell dist html`
2. Copy the chosen landscape, both sizes, into `my-project/demo/app/blocks/my-day/scene/`: `assets/landscapes/<key>-1280.webp` and `<key>-2560.webp`. Keys: `fjord-first-light`, `alpine-lake`, `dune-ridge`, `beech-forest`, `coastal-cliffs`, `rice-terraces` (Terraced hills at dusk), `frozen-lake-aurora`, `lavender-hills`. The scene's accent colour is in `assets/landscapes/scenes.json`.
3. Start the install in `my-project/demo/app/` right away (`npm install --no-audit --no-fund`) while you write code. If Node is older than 22.23.4 or npm fails twice, stop the Worker path and use **Fallback** below.
4. Read `my-project/demo/app/blocks/my-day/src/useDay.ts` (the whole API is in its header comment) and `scene.ts`. Do not read the other data files unless a type error points there.
5. Write `my-project/demo/app/blocks/my-day/src/App.tsx` and `styles.css`. You may add small components in new files in that folder. Requirements:
   - Full-bleed landscape via `sceneUrl("<key>-2560")` (the 1280 file for narrow screens is optional), with a scrim or panel so text stays readable on bright and dark pictures. Fallback gradient when no picture. Read the note at the top of `styles.css`: no `z-index: -1` backdrop.
   - Greeting `day.greeting`, the time and date. If the learner gave a name, set `NAME` in `blocks/my-day/src/config.ts` to it (otherwise the preview greets its sample viewer "Ada").
   - Their answer to question 2 decides the first view and hierarchy. Their answer to question 3 decides the focus interaction. Use their feel word for type, spacing and motion.
   - Focus: `day.chooseFocus(task)` sets or changes it; show the current focus clearly (`day.focus`, `day.isFocus`). Choosing focus never completes a task.
   - Done: a separate, clearly different control calling `day.complete(task)` / `day.reopen(task)`.
   - Empty day: when `day.todayTasks` is empty show a friendly line, not a blank screen. Loading and `day.failure` states as plain text. Show `day.notice` if set.
   - Real `<button>` elements, visible focus outline, works with keyboard. Long titles wrap. Layout works from 700 px wide up.
   - No network requests, no new npm packages, no external fonts. System font stacks only.
6. In `my-project/demo/app/` run `npm run check`, then `npm test`, then `npm run build:block`. Fix your own files until all three pass. Do not edit the data layer to make checks pass; if a check fails there, report it.
7. Start the preview **as a background process**, never chained after other commands in the foreground (it runs until stopped and would block you): use your background-command feature, or `nohup npm run dev > preview.log 2>&1 &` (Windows: `Start-Process npm -ArgumentList 'run','dev' -RedirectStandardOutput preview.log`). It writes sample data, then runs the local dev shell; no Notion CLI or login needed. Read the shell URL from its output (usually `http://localhost:9873`). Leave it running.

## 4 · Hand over to the learner

Send one short message:

> Ready: open <shell URL> in Chrome. In the bottom bar choose **Layout → Page**.
> Try this: 0) is your landscape showing? 1) pick a focus 2) change it to a different task 3) check nothing got ticked done 4) tick one task done with the separate control.
> The gear button (**Workspace**) → **Focus** shows the Focus "database" — one row for today, updated when you change your mind. That row is what Notion would store.
> Note: the local preview keeps changes in memory; refreshing the browser resets the sample data. That's expected.
> Want to see an empty day? Tell me and I'll run `npm run sample -- --empty` (the preview reloads by itself; `npm run sample` brings the tasks back).

Then write `my-project/demo/HANDOFF.md` (see `guide/handoff.md`): mode demo, answers, files written, check results with times, preview command, what the learner should click, anything unfinished. Keep it under 30 lines.

Do not offer comparison with the public Daylight example; the instructor reveals it after everyone has seen their own build.

If the learner reports a problem with the interaction, fix it in their `App.tsx` / `styles.css` only, rerun `npm run check`, and the dev shell reloads by itself.

## Fallback · no Node or install failed

Build `my-project/demo/app.html` instead: copy `starter/html/blank.html`, keep its `<script>` includes (`sample-data.js`, `focus-store.js`, relative paths adjusted to `../../starter/html/`) and the picture path (`../../assets/landscapes/<key>-2560.webp`), then implement the same requirements with plain HTML, CSS and JavaScript. Focus is stored with `FocusStore` (one row per day in localStorage, so it survives reload here). Tell the learner to open the file by double-clicking it. Record in `HANDOFF.md` that the Worker port is still missing.
