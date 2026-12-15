# What has been tested · v0.3.0

Tested on 15 December 2026 on one Mac that was already logged in to `ntn`. Everything else is **untested**. Please report what you see, and we'll help.

| Check | Result |
|---|---|
| First-run prompt in an empty `Bootcamp` folder · Claude Code 2.1 CLI (Sonnet), headless | Created `Bootcamp/notion-custom-blocks-ops` on `main`. Page, versions, `ntn doctor` and `ntn workers availability` all ran, and the report was correct and private. About 45 s. It gave the folder path and told the learner to open it on Thursday |
| First-run prompt · Codex CLI 0.172, headless | Created `Bootcamp/notion-custom-blocks-ops` on `main` with `.git`. Same correct report in about 70 s, and the same folder instructions for Thursday |
| `/update-kit` (Claude) with learner work in `initiatives/2026-12-weekly-review/` | Pulled a real new commit fast-forward in about 10 s. The learner's initiative and `my-setup/` were untouched, and it summarised the change in plain language |
| First-run prompt from a folder named `Downloads` | Created nothing. Suggested `~/Documents/notion-custom-blocks-ops` and asked first |
| First-run prompt again inside an existing ops folder | Didn't clone again. Asked before replacing the existing page |
| Git ignores `initiatives/<name>/` and `my-setup/` | Verified with `git check-ignore`. Learner work never shows in `git status` |
| `setup-check/check-tools.sh` | Correct for Node 22.22 (below), 24.22 (ok) and missing. Works from paths with spaces |

**Declined in every rehearsal, so not yet exercised:** installing Node or `ntn`, `ntn login` and switching workspace, the blocked outcomes (`not_eligible`, `paused_*`, `canCreateWorker = false`), creating the folder after the learner confirms a Documents location, and the ZIP route.

**Not tested at all:** Windows, Linux, the Claude Desktop and Codex desktop apps, Claude in Chrome detection, a real learner session, and Claude Cowork (not supported).
