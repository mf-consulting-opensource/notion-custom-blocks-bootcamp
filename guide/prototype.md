# Prototype mode · several start pages to click through (for the agent)

Room 2. The learner already has a demo build (or at least a brief). Now they see **3–5 clickable versions of one moment**, click through them in the browser, and pick one, saying why. Prototypes are cheap, throwaway HTML: no installs, no Notion, no network. Target: first version clickable within 5 minutes, all versions within 15.

The same mode works inside the normal guide (`build.md` calls it during the grill) for any idea, not only the start page.

## 1 · Find the moment

1. Find the initiative: the one the learner names, otherwise the newest `initiatives/*-daylight*/`. No initiative yet? Create `initiatives/YYYY-MM-daylight/` from `_template/` and use `briefs/daylight.md` with defaults (who: you, morning; landscape: Alpine lake; calm).
2. Read its `README.md`, `decisions.md` and `HANDOFF.md`, and `BRAND.md` / `DESIGN.md` at the kit root if they exist. If there is a demo build in `block/`, glance at its `App.tsx` only to know what the learner has already seen.
3. Name the moment in one line, for example: "8:00, before email: see today, pick one focus, change your mind."

## 2 · Ask once

Send exactly one question, then wait:

> I'll make you 4 versions of your start page to click through. **Wildly different, or fine-tuned?**
> - *Wildly different:* different ideas of what the page is for (one big focus · a list · a calm view first · one suggestion at a time).
> - *Fine-tuned:* your current design in 4 variations (layout, type, how you pick and change focus).
> *(Default: wildly different. You can also say 3 or 5 versions.)*

Don't ask anything else before building. Fill gaps from the brief and the demo answers.

## 3 · Build the versions

Folder: `I/prototypes/` (I = the initiative). Never overwrite a file there; continue the numbering.

1. Copy `starter/html/sample-data.js` and `focus-store.js` into `I/prototypes/` (once).
2. **Version 1 first, fast:** copy `starter/html/blank.html` to `I/prototypes/v1-<slug>.html` (slug = two or three words, e.g. `v1-big-focus.html`). Picture: `../../../assets/landscapes/<key>-2560.webp`. Build it, then tell the learner to open the switcher (step 4) or the file and try it while you build the rest.
3. **Versions 2–4 (or 3–5):** one file each. Each version must differ in **behaviour or hierarchy**, not only colour.
   - Wildly different: pick from, or invent beyond: one big focus statement ↔ the list first with focus highlighted ↔ landscape and greeting first, tasks on demand ↔ one suggestion at a time ("not this one") ↔ keyboard-first.
   - Fine-tuned: keep the learner's current idea; vary one thing per version (density, where focus sits, how you change it, type scale, scrim and contrast).
4. **Switcher:** `I/prototypes/index.html`: one row of buttons (and keys 1–5) that loads each version in a full-size `<iframe>`, the one-line description of the current version under the buttons, and a link to open it alone. All versions share the same `FocusStore`, so a focus picked in one shows in all.
5. Every version must:
   - show the same tasks (`SAMPLE.tasks`; `SAMPLE.three` first), and today's focus (`FocusStore.get(SAMPLE.today)`);
   - pick and change the focus with `FocusStore.choose`, without completing anything;
   - complete separately, with undo (on screen is enough here);
   - handle an empty day (`?empty` in the URL) and long titles;
   - keep text readable over the picture; work by keyboard; system fonts; no network, no libraries.
6. Put the one-line description at the top of each file (HTML comment) and in the switcher.

## 4 · Hand over and wait

> Open `initiatives/<name>/prototypes/index.html` (double-click it). Click through every version: pick a focus, change your mind, tick one done, and try `?empty` on one. Then tell me which one you'd keep, and **why**, in a sentence. A mix is fine ("2, but with the suggestions from 4").

Don't pick a winner for them. Don't delete or rewrite versions they haven't rejected. If they want a mix, add it as a new version (`v5-…`) and let them click it.

## 5 · Save the choice

1. In `I/decisions.md`, under **Chosen variant**: the file, and the learner's reason **in their words**. Under **Design rules**: three to six rules you both read from the chosen version (image and contrast, hierarchy and type, spacing, interaction).
2. Update `I/HANDOFF.md`: `Mode: prototype`, versions made, choice and reason, next action.
3. If `DESIGN.md` exists at the kit root and the choice needs something it doesn't cover, ask once: "Add this to your design guide?" (the design skill, `.claude/skills/design/SKILL.md`).
4. Offer the next step, without starting it: "Want this in your real block? Say: **Help me build my own custom block**, and we'll plan, build, check and (if you want) deploy it." When the builder ports a prototype into a block that already holds the demo, it uses `block-2/`.

Teaching note, after they chose: "What you just did is called *prototyping*: cheap, clickable answers to a design question, before anyone builds the real thing."
