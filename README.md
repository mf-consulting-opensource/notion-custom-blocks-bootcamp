# Notion Custom Blocks Bootcamp · learner kit

Materials for the Notion Custom Blocks Bootcamp, 17 December 2026. The current release (**v0.2.0**) contains the participant **setup check**. It gets a computer ready for the workshop, including Node, the Notion CLI and a Workers permission check.

**→ Begin with [START-HERE.md](START-HERE.md).**

## Quick start

```
git clone --branch v0.2.0 https://github.com/mf-consulting-opensource/notion-custom-blocks-bootcamp.git
```

No Git? [Download the ZIP](https://github.com/mf-consulting-opensource/notion-custom-blocks-bootcamp/archive/refs/tags/v0.2.0.zip) instead.

Easiest: paste the one prompt from [START-HERE.md](START-HERE.md) into Claude Desktop → Code (or the Codex app) in an empty local folder. Or open the folder in a **local** session and run:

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
| `setup-check/check-tools.sh` | Read-only version check for macOS and Linux. Installs happen only through the guide, with permission |
| `setup-check/readiness-template.txt` | Report format |
| `AGENTS.md`, `CLAUDE.md` | Agent rules: local only, no installs, no credentials |
| `TESTED.md` | What has and hasn't been verified |

The workshop skills are project-local, and no skills are installed globally. The setup check may install Node and the Notion CLI, but only after the learner agrees to each install, and only from official installers.

## Tested so far

See [TESTED.md](TESTED.md) for exactly what has been verified and what hasn't. Please don't assume an untested combination works. If it doesn't, the report tells us where to help.

## License

MIT. See [LICENSE](LICENSE). The workshop examples build on [mf-consulting-opensource/notion-custom-blocks](https://github.com/mf-consulting-opensource/notion-custom-blocks), which is also MIT.
