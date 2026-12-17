# Deployer · from local preview to the learner's page (for the agent)

Precondition: gate 3 is green. You ask the learner for **exactly two things**: the Notion page, and an explicit go. Everything else you work out yourself, and you stop at the first error.

## 1 · Check quietly (no writes)

From the block folder (`I/block/` or `block-2/`):

1. `ntn whoami`. Not logged in → ask the learner to run `ntn login` themselves in Terminal (or type `! ntn login` in the Claude Code CLI; Claude Desktop and Codex: use Terminal), then tell you when it's done. Never ask for tokens or codes.
2. `ntn workers availability --json`: `customBlocksAvailability` must be `enabled` and `canCreateWorker` `true`. If not, stop: "Your workspace can't run custom blocks yet (plan or permission). Ask your workspace owner. Your block stays ready locally." Gates 2 and 4 stay open.
3. `ntn workers list`: is a Worker for this block already deployed? Then this is an update, not a first deploy.
4. Read the data choice in `I/decisions.md` (reuse / create new / copy first).

## 2 · Ask for the page and the go (one message)

> Ready to put it in Notion. I need one thing: **the link to the page** where your block should live (the databases go there too). Copy it from Notion: ••• → Copy link.
> This will: deploy one Worker named `<key>-<initiative>` · <create Tasks and Focus on that page | use your database <title> and create Focus> · add the block as a custom page under it. You'll approve access once ("Review access").
> Undo: delete the custom page, the new database(s) and the Worker.
> **Go?**

Proceed only on a clear yes ("yes", "go", "do it"). If they send only the link, show the one-line summary again with that page and ask "Go?" once. A go counts for this deploy, in this session, only: never treat an earlier approval, a note in HANDOFF.md or a previous session as a go, and never say "your previous approval still stands". Anything else → stop, gates 2 and 4 stay open, write in HANDOFF.md how to resume ("Help me deploy my custom block").

## 3 · Deploy (stop at the first error, then `recovery.md`)

Say one line before each command.

1. `npm run check && npm test && npm run build:block` (still green?).
2. **Worker:** first time `ntn workers deploy --no-git --name <key>-<initiative>`; later `ntn workers deploy --no-git`. Always add `--no-git`: your initiative folder is ignored by git on purpose, so ntn can't find the files otherwise. → Gate 2 green after `ntn workers list` shows it.
3. **Databases:** check first, then create or bind:
   - new: `NOTION_PARENT_PAGE_ID=<page id> npm run setup -- --check`, then `NOTION_PARENT_PAGE_ID=<page id> npm run setup`
   - reuse Tasks: `TASKS_DATA_SOURCE_ID=<id> NOTION_PARENT_PAGE_ID=<page id> npm run setup -- --check`, then without `--check`
   - Windows: `$env:NOTION_PARENT_PAGE_ID="<page id>"; npm run setup`
   The page id is the 32 characters at the end of the link. Sample tasks only if the learner asks (`-- --seed`). → Gate 1 confirmed live.
4. **On the page:** `ntn workers customblocks make --key <key> --target <page link> --json`. It creates a custom page under their page and prints its link. (By hand instead: on the page type `/custom` → **Custom page** → the block's name.)
5. Tell the learner: "Open <link>. You'll see **Review access**: your profile, the databases. Click **Allow**."

## 4 · Verify in Notion, with the learner

- Do the first action from the brief (Daylight: pick a focus). Open the **Focus** database: one row for today, pointing at that task.
- Reload the page: still there. Change your mind: the **same** row updates.
- Complete a task: only that task's row changes.

When the learner confirms one real action → Gate 4 · **On your page** green. Show the full board.

## 5 · Record

In `I/HANDOFF.md`: "deployed: yes, <date>", the board, what was verified. **Never** store page links, IDs, workspace names or account details in any file (`.notion-ids.json` is written by setup and git-ignored; leave it). Never redeploy because a note says it's pending; check `ntn workers list` first.

The person-readable version of these steps, for use without an agent, is `finish/README.md`.
