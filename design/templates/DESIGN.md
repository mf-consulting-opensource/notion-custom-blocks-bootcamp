---
status: empty        # empty | draft | in-use
brand: BRAND.md
preview: design-guide.html
updated:
---

# Custom block design guide

How custom blocks look in this Notion workspace. Every block reads this before it writes UI. When a block needs something new, add it here first.

## Principles

1. **One job per block.** One focus, at most three primary actions.
2. **Native first.** A block sits between Notion pages and databases; it should feel like it belongs there.
3. **Same thing, same look.** A status, a button or an empty state looks identical in every block.

## Fit with Notion

- **Width:** works from 360 px (side peek) to full page width. No horizontal scroll.
- **Height:** pick a default height and stick to it (for example 480 px); scroll inside, not the page.
- **Modes:** light and dark both; follow the page.
- **Font:** Notion's UI stack (`ui-sans-serif, -apple-system, "Segoe UI", Helvetica, Arial`), unless `BRAND.md` says otherwise.

## Tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| `surface` | #ffffff | #191919 | block background |
| `surface-2` | #f7f6f3 | #202020 | side panels, inputs |
| `text` | #37352f | #ffffffcf | body |
| `muted` | #91918e | #ffffff71 | labels, meta |
| `line` | #e9e9e7 | #ffffff17 | borders |
| `accent` | from BRAND.md | | primary button, selection |
| `ok` / `warn` / `danger` | Notion green / yellow / red | | states only, never decoration |

- **Type scale:** three sizes only, for example 24 / 15 / 12 px. Weights 400 and 600.
- **Spacing:** 4 px base, 8 px grid: 4, 8, 12, 16, 24, 32.
- **Radius:** 6 px for controls, 10 px for cards.
- **Shadow:** none, or one soft shadow for floating elements only.
- **Motion:** 150–250 ms ease-out; respect reduced motion.

## Status colours

Use Notion's own select colours for anything that mirrors a database property, so the block matches the database next to it.

| Status | Colour |
|---|---|
| Not started | gray |
| In progress | blue |
| Waiting | yellow |
| Done | green |
| Blocked | red |

## Components

- **Buttons:** primary (filled accent, at most one per view), secondary (outline), quiet (text only), destructive (red text, always confirms).
- **Chips:** status chips as in the table above; no free-colour tags.
- **List rows:** 36 px high, title left, meta right in `muted`.
- **Cards:** only when items need a picture or two lines of meta.
- **Inputs:** `surface-2` background, label above, help text below.
- **Toasts:** bottom right, 3 s, one line, describe what happened ("Contract sent").

## States

Every block designs these, not only the happy path:

- **Empty:** one line saying what will appear, plus the action that adds the first item.
- **Loading:** skeleton rows, never a spinner over everything.
- **Error:** what failed, in plain words, and a retry.
- **No access:** what's missing and who can grant it.

## Words

- Sentence case everywhere. Buttons start with a verb ("Send for signature").
- Numbers: locale format, units always shown.
- No emoji in UI unless `BRAND.md` allows it.

## Accessibility

- Text contrast at least 4.5:1, large text 3:1.
- Every action reachable by keyboard, visible focus ring.
- Never colour alone: pair status colour with text.

## Never

- Gradients, glassmorphism or background photos behind text, unless the block is a deliberate "place" (like a start page) and this guide says so.
- More than one primary button in a view.
- New colours that aren't in this file.

## Decision log

| Date | Decision | Why |
|---|---|---|
| | | |

## Block register

| Block | Page | Follows guide since |
|---|---|---|
| | | |
