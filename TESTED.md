# What has been tested · v0.2.0

Tested on 15 December 2026 on one Mac, which was already logged in to `ntn`. Everything else is **untested**. Please report what you see, and we'll help.

| Check | Result |
|---|---|
| Email prompt in an empty folder · Claude Code 2.1 CLI (Sonnet), headless rehearsal | Cloned the kit into the folder, built the focus page, read versions, ran `ntn doctor` and `ntn workers availability`, and wrote a correct, private report in about 35 s |
| Email prompt in an empty folder · Codex CLI 0.172, headless rehearsal | Same result in about 75 s. Its sandbox blocked writing `.git`/`.agents`, so it used the ZIP. The Codex app asks the learner to approve this instead |
| `ntn workers availability --plain` on a Workers-enabled workspace | `enabled true enabled member` was read and reported correctly. The workspace name stayed out of the report |
| Focus pages from both agents (v0.1.0 check, same step), in Chrome | Clicking a task set the focus, and a second click moved it. No external resources |
| `setup-check/check-tools.sh` | Correct for Node 22.22 (below), Node 24.22 (ok) and no Node (missing). Works from a path with spaces |
| Anonymous HTTPS clone of tag `v0.2.0` and the ZIP | Checked after publishing |

**In the rehearsals the tester declined every install, update and login**, so these paths are written from the official instructions but **not yet exercised**: installing Node (fnm, nvm, Homebrew, the .pkg installer, winget), installing or updating `ntn`, `ntn login` with workspace selection, and the outcomes `not_eligible`, `paused_*` and `canCreateWorker = false`.

**Not yet tested at all:** Windows, Linux, the Claude Desktop and Codex desktop apps, a real interactive session with a learner, Claude in Chrome detection, and Claude Cowork (not supported).
