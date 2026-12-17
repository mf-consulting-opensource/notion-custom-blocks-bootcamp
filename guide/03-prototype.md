# 3 · Prototype: several designs you can switch between

**What you do:** get a first clickable design quickly, then at least two more that behave *differently*. Click through all of them. You'll choose in the next step — not the agent.

Why: the first idea is rarely the best. Comparing real, clickable alternatives on the same data shows you what you actually want, and it costs minutes, not days. No installs, no Notion, no network.

**Agent:**

1. Create `my-project/prototypes/prototypes.html` from `starter/html/blank.html` (fix the relative paths: `../../starter/html/…`, pictures `../../assets/landscapes/<key>-2560.webp`). One file, one shared dataset (`SAMPLE.tasks`; the first three are `SAMPLE.three`), focus via `FocusStore`, no network, no frameworks, system fonts.
2. **Version A first, fast.** Build the most direct reading of the brief. Tell the learner to open the file (double-click) and try it. Ask what they noticed in one sentence. Don't polish.
3. **Then versions B and C**, in the same file, with a switcher (tabs or keys 1/2/3) that keeps the selected focus when switching. Each must differ in **behaviour**, not just colour. Pick from, or invent beyond:
   - choose directly from the full list ↔ reveal a short list of three on demand ↔ one suggestion at a time ("not this one")
   - focus as a full-screen statement ↔ focus as a highlighted row ↔ focus in a corner, landscape first
   - mouse-first ↔ keyboard-first (arrows + Enter) ↔ one big button
   Describe each in one line at the top of the file and in chat.
4. Each version must: show the same three tasks, pick and change focus without completing anything, complete separately (undo possible), handle `?empty` (add `?empty` to the URL), keep text readable over the picture, work by keyboard.
5. Optional, if the learner wants more range: add a version that uses a different landscape, or a "personal use case" version with their own three fictional records.
6. **Stop.** Ask the learner to click every version: pick, change, complete, empty day. Ask them to say what they liked and disliked about each. Do not choose a winner for them, and do not delete losing versions.

If they're slow to respond because the instructor is talking, wait. Don't add more versions unasked.

Update HANDOFF.md: step 3 done, files, next: design rules.

**Teaching note (name it after they did it):** this is *prototyping* — cheap, throwaway, clickable answers to a design question.
