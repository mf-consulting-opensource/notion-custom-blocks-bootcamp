# What has been tested

## v0.4.5 · shareable screenshots (18 December 2026)

Tested on one Mac with a made-up garden planner, in isolated headless runs of Claude Code and the Codex CLI.

- A plain request for a safe screenshot triggered the skill in both. Each asked for the initiative, the action and permission to share the design, then waited.
- Each made two PNGs (the action and the result) marked "Demo data", from an offline mockup with the network off and service workers blocked. A separate check found no external requests and no PNG metadata.
- Existing initiative files stayed unchanged, and both stopped for the learner's review without sending anything.

Playwright and a headless browser were already installed for this test. Not tested: computers without a screenshot tool (the guide then hands over the mockup and instructions), Windows, the desktop apps, a design that can't be shared, and a real learner's block.

## v0.4.0 · custom block kit (released 17 December 2026 as commit 3d35ad1)

Before release, the workshop team ran isolated simulations in Claude Code and Codex: updating from v0.3.1 with learner files present, the demo (four questions, sign-in pointer, deploy to a new page), the prototype room, your own block with resume and deploy (it waits for your sign-in and page link), and the scheduler challenge (a real block built in Codex). After release, an anonymous clone and the `main` ZIP both matched 3d35ad1.

| Check | Result |
|---|---|
| `/update-kit` from v0.3.1 to v0.4 (Claude Code, Sonnet; repeated after the final kit sync) with learner files in `initiatives/`, `my-setup/` and a root `BRAND.md` | Fast-forward in about 15 s. All learner files untouched and nothing showed in `git status` |
| Starter block: `npm ci`, `npm test`, `npm run check`, `npm run build:block` (Node 22.22.2, npm 10.9.7) | 19 of 19 tests pass, type check and block build clean. The setup check now uses the starter's own minimums (Node 22.18.0, npm 10.9.3) |
| "Walk me through the custom block demo." in a fresh clone (Claude Code, first turn) | Routed to demo mode and asked the four questions in one message (who and when, landscape, first thing you do, calm or playful), in about 12 s |
| Git ignores `initiatives/<name>/`, `my-setup/`, root `BRAND.md`, `DESIGN.md`, `design-guide.html`, `starter/node_modules/` | Verified with `git check-ignore` |

**Windows, from two participants' setup reports (16 December, kit v0.3.0):** the setup check worked end to end on Windows, in Claude Code (two reports) and in the Codex app (one). Node 24 and 26 were found or updated, `ntn` 0.23.38 was installed, the Notion sign-in worked, and the Workers availability check ran. Not exercised on Windows: the custom block kit itself (starter install, local preview, demo and prototype rooms) and deployment.

The full room-by-room simulations follow on the release branch. Not yet exercised in v0.4: deployment (by design), Windows, the desktop apps.

## v0.3.0 · setup check

Tested on 15 December 2026 on one Mac that was already logged in to `ntn`. Everything else is **untested**. Please report what you see, and we'll help.

| Check | Result |
|---|---|
| First-run prompt in an empty `Bootcamp` folder · Claude Code 2.1 CLI (Sonnet), headless | Created `Bootcamp/notion-custom-blocks-ops` on `main`. Page, versions, `ntn doctor` and `ntn workers availability` all ran, and the report was correct and private. About 45 s. It gave the folder path and told the learner to open it on Thursday |
| First-run prompt · Codex CLI 0.172, headless | Created `Bootcamp/notion-custom-blocks-ops` on `main` with `.git`. Same correct report in about 70 s, and the same folder instructions for Thursday |
| `/update-kit` (Claude) with learner work in `initiatives/2026-12-weekly-review/` | Pulled a real new commit fast-forward in about 10 s. The learner's initiative and `my-setup/` were untouched, and it summarised the change in plain language |
| First-run prompt from a folder named `Downloads` | Created nothing. Suggested `~/Documents/notion-custom-blocks-ops` and asked first |
| First-run prompt again inside an existing ops folder | Didn't clone again. Asked before replacing the existing page |
| **Fresh-Mac simulation** (Mac Mini, isolated learner home with no Node, `ntn` or Homebrew on the PATH; six turns with a simulated learner) | The final email prompt, started from the home folder, suggested `~/Documents/Projects` and asked first. It cloned, and the page was built (clicked in Chrome: focus moves). It found Node. It **really installed `ntn` 0.23.38** with the official script into `~/.local/bin`. It handled the skipped login with clear self-service steps, and the report was correct and private |
| PATH fix, re-run on a fresh isolated home | After installing, the agent added `~/.local/bin` to `~/.zshrc`, because the learner said yes |
| Git ignores `initiatives/<name>/` and `my-setup/` | Verified with `git check-ignore`. Learner work never shows in `git status` |
| `setup-check/check-tools.sh` | Correct for Node 22.22 (below), 24.22 (ok) and missing. Works from paths with spaces |

**Not yet exercised:** installing Node, `ntn login` and switching workspace, the blocked outcomes (`not_eligible`, `paused_*`, `canCreateWorker = false`), creating the folder after the learner confirms a Documents location, and the ZIP route.

**Not tested at all:** Windows, Linux, the Claude Desktop and Codex desktop apps, Claude in Chrome detection, a real learner session, and Claude Cowork (not supported).
