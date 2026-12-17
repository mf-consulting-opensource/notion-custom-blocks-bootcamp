# Finish on your own · deploy your block to Notion

Do this after class, on a workspace where you're allowed to create Workers. Each step says what it changes. Your agent can walk you through it: say "Help me deploy my custom block" (or `/custom-block`, `$custom-block`). It will stop before every step that writes to Notion.

Everything below runs from your build folder: `initiatives/<name>/block/` (or `block-2/`).

## Before you start

| Need | Check |
|---|---|
| Notion **Business or Enterprise** plan, permission to create Workers | `ntn workers availability --json` shows `customBlocksAvailability: enabled` and `canCreateWorker: true` |
| Node 24 (or 22.18+) and npm 10.9.3+ | `node -v`, `npm -v` |
| Notion CLI, logged in **by you** to the right workspace | `ntn --version`, then `ntn login` (in your own terminal), then `ntn whoami` |
| A page you can edit, to hold the two databases | open it in Notion |

Never paste tokens or passwords into a chat or a file. If you're on a work account and unsure, ask your workspace owner first. Custom blocks are in public beta; custom pages in alpha.

## Steps

1. **Checks pass locally.** `npm ci` (or `npm install`), `npm run check`, `npm test`, `npm run build:block`.
2. **Deploy the Worker** — creates one Worker in your workspace. Use a name that is unique to you:
   `ntn workers deploy --no-git --name my-day-<yourname>`
   Later deploys: `ntn workers deploy --no-git`.
3. **Create and bind the databases** — creates **Tasks** and **Focus** on the page you choose, and connects the block to them. Copy the page ID from the page's link (the 32 characters at the end).
   `NOTION_PARENT_PAGE_ID=<page id> npm run setup`
   Windows PowerShell: `$env:NOTION_PARENT_PAGE_ID="<page id>"; npm run setup`
   Want invented sample tasks? Add `-- --seed`. To see what would change first: `npm run setup -- --check`.
   Already have a Tasks database? See `adapt-existing.md` first.
4. **Add it to a page** — on any page, type `/custom`, choose **Custom page**, then **My Day** (or the name you gave it in `src/index.ts`). Or: `ntn workers customblocks make --key my-day --json`.
5. **Approve access** — the first time, you see **Review access**: your profile, Tasks (read, edit), Focus (read, add, edit). Click **Allow**. Everyone who opens it approves once, and needs access to both databases too.

## Verify

- Pick a focus. Open the **Focus** database: one row for today, pointing at that task.
- Reload the page: the focus is still there.
- Change your mind: the **same** row updates (no second row).
- Complete a task: only that task's row changes (Status Done, Completed at).
- Ask a colleague to open the page: they approve access once and see the same data.

## If something goes wrong

| Problem | What to do |
|---|---|
| `canCreateWorker: false` | plan or permission: ask your workspace owner |
| Setup says a property has the wrong type | your existing database differs; see `adapt-existing.md` |
| "Not bound yet: deploy first" | run step 2, then step 3 again (safe to re-run) |
| Block shows "needs access" | open **Review access** and allow; check you can open both databases |
| Weird state after experiments | delete the custom page, re-run `npm run setup` (it reuses the saved databases), add the page again |

## Undo everything

Delete the custom page, the **Tasks** and **Focus** databases, and the Worker (`ntn workers list`, then remove it in Notion's developer settings or with the CLI). Your local files in `initiatives/` are untouched.

## Change it later

Edit `blocks/my-day/src/App.tsx` / `styles.css`, run the checks, preview with `npm run dev`, then `ntn workers deploy --no-git`. Time zone: `blocks/my-day/src/config.ts`. Picture: replace the files in `blocks/my-day/scene/`.

Based on the public [Daylight setup guide](https://github.com/mf-consulting-opensource/notion-custom-blocks/blob/8a49cb89e61ef28fe3f4a61417926b74ba203b54/blocks/daylight/AGENTS.md) and Notion's [custom blocks quickstart](https://developers.notion.com/custom-blocks/quickstart).
