# Compare · the public Daylight example

**Open this only after your own version is saved.** Your version stays yours; nothing here gets copied over it.

The public example solved the same brief. It is pinned to the commit this kit was built from:

- Screenshot: [daylight.jpg](https://github.com/mf-consulting-opensource/notion-custom-blocks/blob/8a49cb89e61ef28fe3f4a61417926b74ba203b54/docs/screenshots/daylight.jpg)
- Source: [blocks/daylight](https://github.com/mf-consulting-opensource/notion-custom-blocks/tree/8a49cb89e61ef28fe3f4a61417926b74ba203b54/blocks/daylight) — the interface is in `blocks/daylight/src/App.tsx` and `index.css`
- Its setup guide: [AGENTS.md](https://github.com/mf-consulting-opensource/notion-custom-blocks/blob/8a49cb89e61ef28fe3f4a61417926b74ba203b54/blocks/daylight/AGENTS.md)

Your starter's data layer (`useDay.ts` and the files it uses) comes from that example, so the same Tasks and Focus rows drive both. Only the interface differs — which is the point.

## Do the same task on both

1. Find today's tasks. 2. Pick a focus. 3. Switch it. 4. Complete one task.

What did each make easy? Where did you hesitate?

## Write it down (`initiatives/<name>/compare.md`)

- **Keep** — what yours does better, for you
- **Borrow** — one or two ideas worth taking
- **Leave out** — what the example does that you deliberately don't want

Then make **one** borrow as a small change in your own files, rerun the checks, and retest.

## Running the example locally (optional)

Clone it outside this workshop folder, then `cd blocks/daylight && npm ci && npm run dev`. Its weather badge calls Open-Meteo; everything else uses local sample data.

Instructors: cache the screenshot locally before class in case the network is slow.
