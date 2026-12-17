---
name: design
description: Create and maintain the two design files every custom block reads: BRAND.md (your brand) and DESIGN.md (how custom blocks look in your Notion workspace). Use when the learner says "help me set up my design guide", "make my blocks look consistent", "write my brand guidelines", types /design, or when a build is about to start and no DESIGN.md exists.
---


# Design guide

Two files at the repo root. Every custom block build reads both before it writes any UI.

| File | What it holds | Who owns it |
|---|---|---|
| `BRAND.md` | The general brand: name, logo, colours, type, voice. The same for a website, a deck or a block. | The company. Link the official guidelines if they exist. |
| `DESIGN.md` | How custom blocks look **in Notion**: layout, type scale, spacing, status colours, components, states. | The person or team building blocks. |

Consistency matters more than any single choice. In a team workspace, five blocks that each look different feel like five apps glued together.

## When invoked

1. **Look first.** Read `BRAND.md`, `DESIGN.md` and `design-guide.html` if they exist. If both files are filled, ask only what the learner wants to change.
2. **Brand.** If there is no `BRAND.md`:
   - Ask once, in the same message as the step 3 questions when both files are missing: "Do you have brand guidelines, a website or a logo I can work from?" Accept a link, a file, or "no".
   - With a source: extract colours, type and voice into a copy of `design/templates/BRAND.md` saved as `BRAND.md` at the folder root and cite the source at the top.
   - Without one: fill the minimum (one accent colour, a neutral, a typeface, three voice words) from the answers. Mark it `status: minimal`.
3. **Block design.** If there is no `DESIGN.md`, copy `design/templates/DESIGN.md` to `DESIGN.md` at the folder root and fill it from **one message with up to six numbered questions**, each with a default. Use this format, with `---` between questions:

   ```
   ❓ **Q1 · Who sees these blocks?** Just you, your team, or clients?
   ➡️ Default: just you
   ---
   ❓ **Q2 · …** …
   ➡️ Default: …
   ```

   The learner answers all of them at once (talking is fine) or says "defaults". Ask **one follow-up round** only if an answer is unclear. The questions:
   1. Who sees these blocks: just you, your team, or clients? (default: just you)
   2. Calm or dense? (default: calm, one focus per block)
   3. Accent colour: from `BRAND.md`, or Notion's blue? (default: brand)
   4. Status colours: Notion's own select colours, or your brand's? (default: Notion's own, so blocks match the databases next to them)
   5. Light and dark mode both? (default: yes)
   6. Anything you never want to see? (for example, gradients, emoji or all caps; default: nothing)
4. **Write a living preview.** Generate `design-guide.html`: one page showing the colours, type scale, spacing, buttons, chips, a list row, a card, a toast, and empty, loading and error states, in light and dark mode. Open it for the learner.
5. **Keep it current.** During any later build:
   - Read both files before writing UI.
   - If a build needs something the guide doesn't cover, or the learner overrides a rule, ask: "Add this to your design guide?" On yes, update `DESIGN.md`, append a line to its decision log, and regenerate `design-guide.html`.
   - Add the block to the block register in `DESIGN.md`.

## Rules

- Never invent brand facts. If a value isn't in a source or an answer, leave it out or mark it `TBD`.
- Defaults should look native to Notion: Notion's text colours, an 8 px spacing grid, and generous white space.
- Keep both files short enough to read in two minutes. They are instructions for the agent, not a brand book.
- Never edit `design/templates/`; kit updates replace it.
- The guide is optional. If the learner says they don't care about consistency, don't create it, and don't ask again during this session.
