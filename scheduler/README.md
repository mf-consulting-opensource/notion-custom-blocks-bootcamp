# Social scheduler · helpers and the public example

The brief is `briefs/social-scheduler.md`. Start it with: **"Help me build my own custom block"**, then choose the social scheduler.

## Helpers for HTML prototypes

Copy both next to your prototype in `initiatives/<name>/prototypes/` and include them with `<script src="…">`:

- `sample-data.js`: `window.SCHEDULER = { ideas, posts, slots, today }`, fictional, relative to today. `?empty` in the URL gives empty lists.
- `publisher-sim.js`: `PublisherSim.send(post)` returns a Promise that resolves after about a second with `{ ok: true, receipt: "SIM-…", sentAt }`, or, for roughly one send in five (or any post whose text contains "fail"), `{ ok: false, error: "…" }`. Nothing leaves the browser.

## The public example

A complete Worker for a scheduler of this kind, pinned: [blocks/social-scheduler](https://github.com/mf-consulting-opensource/notion-custom-blocks/tree/8a49cb89e61ef28fe3f4a61417926b74ba203b54/blocks/social-scheduler) · screenshot: [social-scheduler.png](https://github.com/mf-consulting-opensource/notion-custom-blocks/blob/8a49cb89e61ef28fe3f4a61417926b74ba203b54/docs/screenshots/social-scheduler.png). Its publishing is simulated too. Read it for ideas after you've built your own; never copy it over your work. To run it, clone it **outside** this kit folder: `cd blocks/social-scheduler && npm ci && npm run preview`.

## Optional: a real publisher, after class

The example's AGENTS.md ("Publishing for real") describes the contract a real publisher must follow: the block writes a send request, a publisher outside Notion answers with a receipt. A free Buffer account with **draft-only** posting is a plausible first step. Not tested here, never required. Keep API keys out of this folder and out of chat.
