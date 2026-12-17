# Demo mode · your own Daylight in one go (for the agent)

The learner watches the whole loop once, quickly: four questions, an automatic plan, a personal working build in local sample mode. No prototypes, no design debate, no deployment. While you work, the instructor explains what happens under the hood, so **do not ask anything after the four questions** unless you are blocked. Target: answers in by minute 3, working preview by minute 15.

Ground rules: `guide/START.md` (read once). Then follow this file exactly. Don't read other guide files, don't explore the repository, don't look up the public Daylight example.

## 1 · Four questions (one message)

Check first: if an `initiatives/*-daylight*/` folder already has a `HANDOFF.md` that says `Mode: demo`, a demo was already started. Show its answers and ask whether to continue that build or start a new one (`…-daylight-2`).

Otherwise send this message, nearly word for word, then wait:

> Let's build **Daylight**: a start page for your day in Notion. The brief has four musts: it shows **today's tasks**, you choose **one focus**, you can **change your mind**, and it sits on **a landscape you like**. Four quick questions. Answer in a few words, or just say "defaults". You can talk instead of typing (dictation) if your app has a microphone button.
>
> **1. Who opens this, and when?** For example "me, Sam, at 8 before email". Your first name goes in the greeting. *(Default: you, first thing in the morning)*
>
> **2. Pick a landscape.** Open `assets/landscapes/index.html` in your browser to see them: Fjord at first light · Alpine lake · Dune ridge at golden hour · Misty beech forest · Coastal cliffs · Terraced hills at dusk · Frozen lake under aurora · Lavender hills at sunrise. *(Default: Alpine lake)*
>
> **3. What's the first thing you do on it?**
> A) Pick my one focus from a few suggestions
> B) Scan today's list and click the one that matters
> C) Breathe first: landscape, greeting and time; the tasks when I ask
> Or say it in your own words. *(Default: A)*
>
> **4. Calm or playful?** *(Default: calm)*
>
> When you answer, I build it straight away. That includes installing the starter's packages **inside your initiative folder** (local only: nothing global, no sign-in, nothing in Notion).

Accept free text. Map each answer to the nearest option and say which. Don't ask follow-ups; fill gaps with the defaults.

The learner's answer is their **yes** to the local `npm install` in `I/block/` (the kit's rule "install only with a yes" is met by it). Don't ask again. Anything global, any sign-in or anything touching Notion still needs its own yes, and the demo never needs one.

## 2 · Save the answers and the plan (no confirmation)

1. Create the initiative `initiatives/YYYY-MM-daylight/` from `initiatives/_template/` (current year and month; if it exists, `…-daylight-2`).
2. Fill its `README.md` (the brief): **Who uses it** and **The moment** from answer 1, **First action** from answer 3, **Success:** "I can see today's tasks, pick one focus and change my mind, on a landscape I like, without accidentally completing anything." Data: Tasks and Focus (given by the starter).
3. Fill `decisions.md`: chosen variant "demo build, no prototypes"; design rules from answers 2–4 in the learner's words.
4. Show the plan in chat, five lines or fewer:
   - **Change:** a start page for <who/when> over <landscape>, greeting <name>, where the first thing you do is <answer 3>, feeling <calm/playful>.
   - **Keeps:** the starter's data layer (Tasks and Focus); only the interface and the picture change.
   - **Checks:** type check, tests, build, then your click test.
   - **Click test:** pick a focus, change it, nothing gets ticked done, tick one task done separately.
   - **Rollback:** delete `block/` in your initiative; nothing else changed.

Then say: "Building now. Follow along with the instructor; I'll tell you when it's ready to click." and continue immediately.

## 3 · Build

Run these from the kit root. Use the learner's OS shell; on Windows use the PowerShell equivalents. `I` below is the initiative folder.

1. Copy the starter without its installed packages or local data into `I/block/` (the template's `block/` holds only `.gitkeep`; copy into it):
   - macOS/Linux: `rsync -a --exclude node_modules --exclude data --exclude .dev-shell --exclude dist --exclude html starter/ I/block/` (or `cp -R` and delete those folders if rsync is missing)
   - Windows PowerShell: `robocopy starter I\block /E /XD node_modules data .dev-shell dist html`
2. Copy the chosen landscape, both sizes, into `I/block/blocks/my-day/scene/`: `assets/landscapes/<key>-1280.webp` and `<key>-2560.webp`. Keys: `fjord-first-light`, `alpine-lake`, `dune-ridge`, `beech-forest`, `coastal-cliffs`, `rice-terraces` (Terraced hills at dusk), `frozen-lake-aurora`, `lavender-hills`. The scene's accent colour is in `assets/landscapes/scenes.json`.
3. Start the install in `I/block/` right away (`npm install --no-audit --no-fund`) while you write code. Check `node -v` **in your own shell**: if Node is older than 22.18 or npm fails twice, stop the Worker path and use **Fallback** below.
4. Read `I/block/blocks/my-day/src/useDay.ts` (the whole API is in its header comment) and `scene.ts`. Read `BRAND.md` and `DESIGN.md` at the kit root if they exist. Don't read the other data files unless a type error points there.
5. Write `I/block/blocks/my-day/src/App.tsx` and `styles.css`. You may add small components in new files in that folder. Requirements:
   - Full-bleed landscape via `sceneUrl("<key>-2560")`, with a scrim or panel so text stays readable on bright and dark pictures. Fallback gradient when no picture. Read the note at the top of `styles.css`: no `z-index: -1` backdrop (the host page is white and would hide it).
   - Greeting `day.greeting`, the time and date. If the learner gave a name, set `NAME` in `blocks/my-day/src/config.ts` (otherwise the preview greets its sample viewer "Ada").
   - **Today's tasks:** `day.todayTasks`, visible or one click away (answer 3 decides which).
   - **One focus, change my mind:** `day.chooseFocus(task)` sets or changes it; show the current focus clearly (`day.focus`, `day.isFocus`). Changing is always possible in one or two clicks. Choosing focus never completes a task.
   - Done: a separate, clearly different control calling `day.complete(task)` / `day.reopen(task)`.
   - Calm → quiet type, soft motion or none. Playful → bolder type, a little motion, respecting reduced motion.
   - Empty day: when `day.todayTasks` is empty show a friendly line, not a blank screen. Loading and `day.failure` as plain text. Show `day.notice` if set.
   - Real `<button>` elements, visible focus outline, works with keyboard. Long titles wrap. Works from 700 px wide up.
   - No network requests, no new npm packages, no external fonts. System font stacks only.
6. In `I/block/` run `npm run check`, then `npm test`, then `npm run build:block`. Fix your own files until all three pass. Don't edit the data layer to make checks pass; if a check fails there, report it.
7. Start the preview **in the background**: your background-command feature, or `nohup npm run dev > preview.log 2>&1 &` (Windows: `Start-Process npm -ArgumentList 'run','dev' -RedirectStandardOutput preview.log`). It writes sample data, then runs the local dev shell; no Notion login needed. Read the URL from its output (usually `http://localhost:9873`). Leave it running.

## 4 · Hand over to the learner

Send one short message:

> Ready: open <URL> in Chrome. In the bottom bar choose **Layout → Page**.
> Try this: 0) is your landscape showing? 1) pick a focus 2) change your mind: pick a different one 3) check nothing got ticked done 4) tick one task done with the separate control.
> The gear button (**Workspace**) → **Focus** shows the Focus "database": one row for today, updated when you change your mind. That row is what Notion would store.
> The local preview keeps changes in memory; refreshing the browser resets the sample data. That's expected.
> Want to see an empty day? Tell me and I'll run `npm run sample -- --empty` (the preview reloads by itself; `npm run sample` brings the tasks back).
> Next, in Room 2: "Help me prototype my start page."

Then write `I/HANDOFF.md`: `Mode: demo`, the four answers, files written, check results with times, preview command, what to click, anything unfinished. Under 30 lines.

Don't offer comparison with the public Daylight example; the instructor reveals it after everyone has seen their own build. Don't deploy.

If the learner reports a problem, fix it in their `App.tsx` / `styles.css` only, rerun `npm run check`; the preview reloads by itself.

## Fallback · no Node or install failed

Build `I/prototypes/v1-demo.html` instead: copy `starter/html/blank.html`, `sample-data.js` and `focus-store.js` into `I/prototypes/`, set the picture path to `../../../assets/landscapes/<key>-2560.webp`, then implement the same requirements with plain HTML, CSS and JavaScript. Focus is stored with `FocusStore` (one row per day in localStorage, so it survives reload here). Tell the learner to open the file by double-clicking it. Record in `HANDOFF.md` that the Worker build is still missing.
