# Demo mode · your own Daylight in one go (for the agent)

The learner watches the whole loop once, quickly: one message of questions, then **unattended** plan → build → check → deploy → handoff. A personal working build in the local preview, and on a page in their Notion where the workspace allows it. No prototypes, no design debate. While you work, the instructor explains what happens under the hood, so **ask nothing after the questions message**. Target: answers in by minute 3, working preview by minute 15, on their Notion page by minute 20.

Ground rules: `guide/START.md` (read once). Then follow this file exactly. Don't read other guide files, don't explore the repository, don't look up the public Daylight example.

## 1 · The questions (one message)

Check first: if an `initiatives/*-daylight*/` folder already has a `HANDOFF.md` that says `Mode: demo`, a demo was already started. Show its answers and ask whether to continue that build or start a new one (`…-daylight-2`).

**Then, quietly, before writing the message** (read-only, say nothing about it): from the kit root run `ntn whoami`, then `ntn workers availability --json`. Deploying is **possible** only if both succeed, `customBlocksAvailability` is `enabled` and `canCreateWorker` is `true`. Anything else (not installed, not logged in, plan or permission, offline) → **not possible**. Remember which; don't retry, don't ask the learner to log in.

Send this message, nearly word for word, then wait:

> Let's build **Daylight**: a start page for your day in Notion. The brief has four musts: it shows **today's tasks**, you choose **one focus**, you can **change your mind**, and it sits on **a landscape you like**. Answer in a few words, or just say "defaults". You can talk instead of typing (dictation) if your app has a microphone button.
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
> **5. Where should it go in Notion?** *(only if deploying is possible)*
> A) a new private page *Notion Custom Blocks Bootcamp* (only you can see it)
> B) paste the link of a page, and it goes there as a subpage
> *(Default: A)*
>
> When you answer, I build, check and put it in Notion without asking anything else. That includes installing the starter's packages **inside your initiative folder** (nothing global, no sign-in), and in Notion: your page, one Worker, two small databases (Tasks with a few invented sample tasks, and Focus) and the block.

If deploying is **not possible**, leave out question 5 and the "in Notion" half of the last paragraph, and add this one line instead: "Your workspace isn't ready to deploy, so today's result is the local preview."

Accept free text. Map each answer to the nearest option and say which. Don't ask follow-ups; fill gaps with the defaults ("defaults" means A for question 5).

The learner's answer is their **yes** to everything that follows: the local `npm install` in `I/block/`, and, if question 5 was asked, the deployment to the place they chose (the answer to question 5 is the go). Don't ask again. Anything global or any sign-in still needs its own yes, and the demo never needs either.

## 2 · Save the answers and the plan (no confirmation)

1. Create the initiative `initiatives/YYYY-MM-daylight/` from `initiatives/_template/` (current year and month; if it exists, `…-daylight-2`).
2. Fill its `README.md` (the brief): **Who uses it** and **The moment** from answer 1, **First action** from answer 3, **Success:** "I can see today's tasks, pick one focus and change my mind, on a landscape I like, without accidentally completing anything." Data: Tasks and Focus (given by the starter).
3. Fill `decisions.md`: chosen variant "demo build, no prototypes"; design rules from answers 2–4 in the learner's words; where it goes in Notion (answer 5, or "local only").
4. Show the plan in chat, five lines or fewer:
   - **Change:** a start page for <who/when> over <landscape>, greeting <name>, where the first thing you do is <answer 3>, feeling <calm/playful>.
   - **Keeps:** the starter's data layer (Tasks and Focus); only the interface and the picture change.
   - **Checks:** type check, tests, build, then your click test.
   - **Click test:** pick a focus, change it, nothing gets ticked done, tick one task done separately.
   - **Notion:** <a new private page | a subpage of your page | local only today>.
   - **Rollback:** delete `block/` in your initiative; in Notion, trash the page and delete the Worker.

Then say: "Building now. Follow along with the instructor; I'll send one message when it's all done." and continue immediately through steps 3–5 without stopping.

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
7. Start the preview **detached**, so it outlives your own background tasks (agent background tasks can be killed after about 10 minutes, and the learner's preview would vanish): macOS/Linux `nohup npm run dev > preview.log 2>&1 &`, Windows `Start-Process npm -ArgumentList 'run','dev' -RedirectStandardOutput preview.log -WindowStyle Hidden`. Don't use your app's background-task feature for it. It writes sample data, then runs the local dev shell; no Notion login needed. Read the URL from its output (usually `http://localhost:9873`). Leave it running.

## 4 · Deploy (only if question 5 was asked; no questions, no retries)

From `I/block/`, say one short line in chat before each command. At the **first** error: stop deploying, don't retry, don't ask; the local preview is today's result. Note what failed in one sentence for the final message and HANDOFF.md, and leave anything already created in place (say which).

1. **The page.** Title *Notion Custom Blocks Bootcamp*. Content: `$'---\ntitle: Notion Custom Blocks Bootcamp\n---\nYour workshop page. Made by the custom block demo.'`
   - Always use `--content=…` with an equals sign; the content starts with `---` and a space-separated value is read as an option.
   - A (new private page): `ntn pages create --content=$'---\ntitle: Notion Custom Blocks Bootcamp\n---\nYour workshop page. Made by the custom block demo.' --json` (no parent: a private top-level page). Read the new page's id from the output.
   - B (a link was given): the 32 hex characters at the end of the link are the parent. `ntn pages create --parent page:<parent id> --content=$'---\ntitle: Notion Custom Blocks Bootcamp\n---\nYour workshop page. Made by the custom block demo.' --json`, so everything lands in one subpage. (Windows PowerShell: the same content in double quotes with PowerShell's backtick-n for each newline, still written as `--content="…"`.)
   - If HANDOFF.md says an earlier run already created this page, don't make a second one: deploy only locally and say so.
2. **The Worker.** Name: `daylight-<first name or "me">`, lowercase, hyphens. `ntn workers list`: if that name exists and this folder has no `workers.json`, add `-2`. Then `ntn workers deploy --no-git --name <name>`. Always add `--no-git`: your initiative folder is ignored by git on purpose, so ntn can't find the files otherwise.
3. **The databases, bound to the block.** `NOTION_PARENT_PAGE_ID=<page id> npm run setup -- --seed` (Windows: `$env:NOTION_PARENT_PAGE_ID="<page id>"; npm run setup -- --seed`). It creates **Tasks** (with invented sample tasks dated today) and **Focus** on that page and binds them.
4. **The block on the page.** `ntn workers customblocks make --key my-day --target <page id> --json`. It creates the block as a custom page under that page; read its link from the output.

Never write page links, ids or names into any file.

## 5 · One final message, then the handoff

Write `I/HANDOFF.md`: `Mode: demo`, the answers, files written, check results with times, preview command, "deployed: yes, <date>, page: new private page | subpage of your page" or "deployed: no — <reason in a few words>", what to click, anything unfinished. Under 30 lines. No links or ids.

Then send **one** message:

> **Done.** Your Daylight: <one line: who/when, landscape, first action, calm/playful>.
> **Local preview:** <URL>, bottom bar **Layout → Page**. Try: is your landscape showing? Pick a focus, change your mind, check nothing got ticked done, tick one task done with the separate control. The gear button (**Workspace**) → **Focus** shows one row for today.
> **In Notion:** <link to the block's page>. The first time, click **Allow** under **Review access** (your profile, Tasks, Focus). Then pick a focus and open the **Focus** database on your page: one row for today. Reload: still there.
> Next, in Room 2, say: **Help me prototype my start page.**

If it wasn't deployed, replace the "In Notion" line with: "**Notion:** <not ready to deploy | deploying stopped at <step>: <reason>>, so today's result is the local preview. Everything is saved; `finish/README.md` or *Help me deploy my custom block* gets it there later."

The local preview keeps changes in memory (a browser refresh resets the sample data); mention it only if the learner asks. Don't offer comparison with the public Daylight example; the instructor reveals it after everyone has seen their own build.

If the learner reports a problem afterwards, fix it in their `App.tsx` / `styles.css` only, rerun `npm run check` (the preview reloads by itself), and if it was deployed, `ntn workers deploy --no-git` (no name the second time).

## Fallback · no Node or install failed

Build `I/prototypes/v1-demo.html` instead: copy `starter/html/blank.html`, `sample-data.js` and `focus-store.js` into `I/prototypes/`, set the picture path to `../../../assets/landscapes/<key>-2560.webp`, then implement the same requirements with plain HTML, CSS and JavaScript. Focus is stored with `FocusStore` (one row per day in localStorage, so it survives reload here). Tell the learner to open the file by double-clicking it. Record in `HANDOFF.md` that the Worker build is still missing.
