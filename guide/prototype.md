# Prototype mode · several start pages to click through (for the agent)

Room 2. The learner already has a demo build (or at least a brief). Now they see **3–5 clickable versions of one moment**, click through them in the browser, and pick one, saying why. Prototypes are cheap, throwaway HTML: no installs, no Notion, no network. Target: Ready (4 versions and the switcher) within 3–5 minutes of the answer.

The same mode works inside the normal guide (`build.md` calls it during the grill) for any idea, not only the start page.

## 1 · Find the moment

1. Find the initiative: the one the learner names, otherwise the newest `initiatives/*-daylight*/`. No initiative yet? Create `initiatives/YYYY-MM-daylight/` from `_template/` and use `briefs/daylight.md` with defaults (who: you, morning; landscape: Alpine lake; calm).
2. Read its `README.md`, `decisions.md` and `HANDOFF.md`, and `BRAND.md` / `DESIGN.md` at the kit root if they exist. If there is a demo build in `block/`, glance at its `App.tsx` only to know what the learner has already seen.
3. Name the moment in one line, for example: "8:00, before email: see today, pick one focus, change your mind."

## 2 · Ask once (one message, two quick questions)

Send exactly this one message, then wait:

> I'll make you 4 versions of your start page to click through. Two quick ones:
> **1) Wildly different, or fine-tuned?**
> - *Wildly different:* different ideas of what the page is for (one big focus · a list · a calm view first · one suggestion at a time).
> - *Fine-tuned:* your current design in 4 variations (layout, type, how you pick and change focus).
> **2) Any design thoughts?** Brain-dump anything loose: a mood, a style, a film or app you like, colours, "make it a cartoon". Or say *skip*.
> *(Defaults: wildly different, skip. You can also say 3 or 5 versions.)*

Don't ask anything else before building. Fill gaps from the brief and the demo answers.

**If they gave design thoughts,** every version honours them, and they win over the demo's look where they conflict:
- *Wildly different* + thoughts → the versions are different takes **on their idea**. Example for "a cartoon, animated, like Inside Out": hand-drawn (wobbly outlines, sketchy SVG), bold flat colour (big shapes, primary palette), character-led (a small character or emotion-blob that reacts when you pick or change focus), animated (CSS keyframes: bounce, float, confetti on focus). Still vary behaviour or hierarchy too.
- *Fine-tuned* + thoughts → the current design, pushed toward their idea in 4 steps or directions.
- Wild ideas are welcome: playful styles, illustration in inline SVG or CSS, CSS animation (respect `prefers-reduced-motion`). Keep everything local and self-contained: no remote images, fonts or libraries. Name the influence in your own words; don't copy characters, logos or artwork from a film or app.

*skip* or no answer → build as described below, without extra style direction.

## 3 · Build the versions (fixed order)

**a) Right after the answer, send exactly one line, then build without stopping:**

> Building 4 versions and a switcher to flip between them. That takes 2–3 minutes. Please wait until I say **Ready**; don't open anything yet.

Folder: `I/prototypes/` (I = the initiative). Never overwrite a file there; continue the numbering.

**b) Shared files (once):** copy `starter/html/sample-data.js`, `focus-store.js` and `switcher-keys.js` into `I/prototypes/`.

**c) Version 1, then the others.** One file each, `vN-<slug>.html` (slug = two or three words, e.g. `v1-big-focus.html`), started from `starter/html/blank.html`. Picture: `../../../assets/landscapes/<key>-2560.webp`. Each version must differ in **behaviour or hierarchy**, not only colour.
- Wildly different: pick from, or invent beyond: one big focus statement ↔ the list first with focus highlighted ↔ landscape and greeting first, tasks on demand ↔ one suggestion at a time ("not this one") ↔ keyboard-first.
- Fine-tuned: keep the learner's current idea; vary one thing per version (density, where focus sits, how you change it, type scale, scrim and contrast).

Every version must:
- show the same tasks (`SAMPLE.tasks`; `SAMPLE.three` first), and today's focus (`FocusStore.get(SAMPLE.today)`); all versions share the same `FocusStore`, so a focus picked in one shows in all;
- pick and change the focus with `FocusStore.choose`, without completing anything; complete separately, with undo (on screen is enough here);
- handle an empty day (`?empty` in the URL) and long titles;
- keep text readable over the picture; work by keyboard; system fonts; no network, no libraries;
- keep the **bottom 72 px free of its main action** (the switcher bar floats there);
- end with `<script src="switcher-keys.js"></script>` before `</body>`; if the version uses arrow or number keys itself, it calls `event.preventDefault()` for them;
- have its one-line description in an HTML comment at the top.

**d) The switcher, always from the template.** Copy `starter/html/switcher.html` to `I/prototypes/index.html` and edit **only** its `VERSIONS` list (file, short name of one or two words, one-line description). Don't restyle or rewrite it: it is a floating pill bar centred at the bottom (← · 1 2 3 4 · →), keys 1–9 and ←/→, light and dark, one URL for everything. Never build a top nav or tabs instead.

**e) Check before Ready.** Make sure every file in `VERSIONS` exists, and each version includes `switcher-keys.js`. If you can run a headless browser (profile in a temp folder, nothing opens on the learner's screen), load `index.html`, press 1–4 and → and confirm each version loads without errors. Fix anything broken first.

## 4 · Ready, then iterate

Only now send **one** message:

> **Ready.** Open `initiatives/<name>/prototypes/index.html` (double-click it). Flip through with the bar at the bottom (or keys 1–4, ← →). **Talk as you go:** dictate your reactions to each one, what you like, what you don't. Mixing is welcome ("the colours of 2 with the layout of 4"). Add any new direction too. When you're done, pick one and say why.

Then a short line per version (number, name, one sentence).

**Iterate.** If they react, mix or add a direction, make a new round **in the same switcher**: add versions 5, 6… to `VERSIONS` (or, if they ask for a fresh set, add the new ones and say clearly which numbers are the new round; never delete files). Every round starts with the same "Building … please wait until I say Ready" line, ends with the same check and a short Ready message. Don't pick a winner for them.

## 5 · Save the choice

1. In `I/decisions.md`, under **Chosen variant**: the file, the learner's reason **in their words**, their design brain-dump **word for word** (or "design thoughts: skip"), and their reactions per round (short, in their words). Under **Design rules**: three to six rules you both read from the chosen version (image and contrast, hierarchy and type, spacing, interaction).
2. Update `I/HANDOFF.md`: `Mode: prototype`, versions made, choice and reason, next action.
3. If `DESIGN.md` exists at the kit root and the choice needs something it doesn't cover, ask once: "Add this to your design guide?" (the design skill, `.claude/skills/design/SKILL.md`).
4. Offer the next step, without starting it: "Want this in your real block? Say: **Help me build my own custom block**, and we'll plan, build, check and (if you want) deploy it." When the builder ports a prototype into a block that already holds the demo, it uses `block-2/`.

Teaching note, after they chose: "What you just did is called *prototyping*: cheap, clickable answers to a design question, before anyone builds the real thing."
