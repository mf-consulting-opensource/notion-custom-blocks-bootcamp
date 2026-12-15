# Notion Custom Blocks Bootcamp · learner kit

Materials for the Notion Custom Blocks Bootcamp, 17 December 2026. This first release (**v0.1.0**) contains only the participant **setup check**.

**→ Begin with [START-HERE.md](START-HERE.md).**

## Quick start

```
git clone --branch v0.1.0 https://github.com/mf-consulting-opensource/notion-custom-blocks-bootcamp.git
```

No Git? [Download the ZIP](https://github.com/mf-consulting-opensource/notion-custom-blocks-bootcamp/archive/refs/tags/v0.1.0.zip) instead.

Open the folder in a **local** Claude Code or Codex session and run:

- Claude Code: `/setup-check`
- Codex: `$setup-check`
- Any agent: `Read START-HERE.md and run the setup check in guide/setup-check.md.`

## What's inside

| Path | Purpose |
|---|---|
| `START-HERE.md` | Learner instructions |
| `guide/setup-check.md` | The single shared setup-check procedure |
| `.claude/skills/setup-check/` | Claude Code entry point (`/setup-check`) |
| `.agents/skills/setup-check/` | Codex entry point (`$setup-check`) |
| `setup-check/check-tools.sh` | Read-only version check for macOS and Linux |
| `setup-check/readiness-template.txt` | Report format |
| `AGENTS.md`, `CLAUDE.md` | Agent rules: local only, no installs, no credentials |
| `TESTED.md` | What has and hasn't been verified |

Everything is project-local. Nothing is installed globally, and no user-wide settings are changed.

## Tested so far

See [TESTED.md](TESTED.md) for exactly what has been verified and what hasn't. Please don't assume an untested combination works. If it doesn't, the report tells us where to help.

## License

MIT. See [LICENSE](LICENSE). The workshop examples build on [mf-consulting-opensource/notion-custom-blocks](https://github.com/mf-consulting-opensource/notion-custom-blocks), which is also MIT.
