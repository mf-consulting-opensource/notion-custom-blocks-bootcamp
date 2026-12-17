# Starter · a neutral Notion custom block

A working Notion Worker with a custom block called **My Day**, the Tasks and Focus data layer from the public Daylight example, and a **blank** interface. You (and your agent) design the interface.

Don't edit this folder: copy it into your initiative's `block/` folder (`initiatives/YYYY-MM-name/block/`) first (the guide does this for you).

| You change | You leave alone |
|---|---|
| `blocks/my-day/src/App.tsx`, `styles.css`, new component files | `useDay.ts`, `tasks.ts`, `focusStore.ts`, `focus.ts`, `task.ts`, `day.ts`, `dates.ts`, `session.ts` |
| `blocks/my-day/scene/` (copy your landscape here) | `src/manifest.ts` (until you adapt your own databases) |
| `src/index.ts`: name, description, icon | `scripts/` |

Everything the interface can use is listed at the top of `blocks/my-day/src/useDay.ts`.

```bash
npm install                 # once, Node 24 recommended (22.18+)
npm run dev                 # local preview with sample data; no Notion account needed
npm run sample -- --empty    # while the preview runs: an empty day (--long: a long title; no flag: back to normal)
npm run check && npm test && npm run build:block
```

The local preview keeps changes in memory; refreshing the browser resets the sample data. In the preview's bottom bar: **Layout → Page** to see it as a Notion custom page, the gear button (**Workspace**) to inspect the Tasks and Focus rows.

Deploying: `finish/README.md`. `html/` holds the no-install scaffolding for HTML prototypes.
