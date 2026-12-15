# What has been tested · v0.1.0

Tested on 15 December 2026 on one Mac. Everything else is **untested**. Please report what you see, and we'll help.

| Check | Result |
|---|---|
| macOS · Claude Code 2.1 (CLI, headless rehearsal) · `/setup-check` | Skill found. Created `my-setup/index.html` and `my-setup/readiness.txt` in about 30 s |
| macOS · Codex CLI 0.172 (headless rehearsal) · `$setup-check` | Loaded `.agents/skills/setup-check`. Created both files |
| Both generated focus pages in Chrome | Clicking a task made it today's focus, and a second click moved it. No external resources |
| `setup-check/check-tools.sh` | Correct with Node 22.22 (below), Node 24.22 (ok), no Node (missing). Works from a path with spaces |
| Anonymous HTTPS clone of tag `v0.1.0` and the ZIP download | Both work without a GitHub login, and their contents are identical |

**Not yet tested:** Windows, Linux, the Claude Desktop and Codex desktop apps, interactive (non-rehearsal) sessions with a real learner, other agents, and anything to do with Notion deployment. The rehearsals answered the questions in advance. In the rehearsals, the browser click was done separately by a tester.
