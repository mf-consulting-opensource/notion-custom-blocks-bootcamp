# Recovery ladder (for the agent)

1. **Ask what they see.** Exact words on screen, not a screenshot of a login. Don't ask for terminal dumps with account details.
2. **One hint.** The smallest next thing to try.
3. **Isolate one step.** Re-run only the failing command; read only its error.
4. **Offer a checkpoint.** Copy (only on request, into a new file or folder in the initiative) from `rescue/`: see `rescue/README.md`.
5. **Offline route.** Continue with the HTML prototype; the Worker port can wait.

After **two failed attempts or five minutes** without progress, offer the next rung. Never spend a whole exercise troubleshooting. Never swap in finished code without asking. A pair can test one working version while the other recovers.

## Common problems

| They see | Likely cause | Try |
|---|---|---|
| `npm` or `node` not found, or `EBADENGINE` | Node missing or older than 22.18 | HTML path now; then `/setup-check` (`$setup-check`) after class. Check `node -v` in the agent's own shell: it can differ from the learner's terminal |
| `npm install` hangs or fails behind a company proxy | network policy | HTML path; try again on another network after class |
| `custom-blocks-dev-shell: not found` | `npm install` did not finish in this app folder | rerun `npm install` there; `npm run dev:ntn` uses the Notion CLI instead |
| Preview link opens but the block is blank | a runtime error | open the browser console of the block frame; fix the error in App.tsx; `npm run check` |
| Port already in use | an old preview is running | use the new URL the dev shell prints (it picks the next free port) |
| Focus disappears after refreshing the browser | expected: the local preview keeps changes in memory | not a bug; it persists after deployment |
| `npm run check` fails in `tasks.ts`/`focusStore.ts` | data layer edited by mistake | restore that file from `starter/` |
| Agent seems stuck for minutes | long command or waiting for approval | look for an approval prompt; otherwise ask it "what are you waiting for?" |
| Agent doesn't know `/custom-block` | skills not discovered (wrong folder opened) | open the kit folder itself (`notion-custom-blocks-ops`); or say the plain sentence, e.g. "Walk me through the custom block demo." |
| Missing Git | the kit came as a ZIP | everything works the same; `/update-kit` handles ZIP copies |
| Notion: no access / "Review access" | workspace permission or plan | that's a workspace question; continue locally, ask the workspace owner |
