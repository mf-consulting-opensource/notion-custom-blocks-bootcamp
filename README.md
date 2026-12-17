# Notion Custom Blocks ops kit

The learner kit for the **Notion Custom Blocks Bootcamp** (17 December 2026), and a long-term home for the custom blocks you build afterwards.

**→ Begin with [START-HERE.md](START-HERE.md).** It has the one prompt that sets everything up.

## How it's organised

```
notion-custom-blocks-ops/
  START-HERE.md       First run, daily use, updates
  AGENTS.md           Rules for Codex and other agents
  CLAUDE.md           The same rules, for Claude Code
  bootcamp/           The workshop overview
  initiatives/        Your own custom blocks, one folder each (ignored by Git)
    _template/        Copied for each new initiative
  guide/              Shared procedures: setup check, update kit, custom block steps
  starter/            The neutral starter block (Worker + local preview)
  assets/ briefs/     Landscape pictures and the demo brief
  rescue/ compare/    Checkpoints and the reveal
  finish/ scheduler/  Deploying at home, the transfer challenge
  cards/              Printable exercise cards
  design/             Templates for BRAND.md and DESIGN.md
  setup-check/        The version check script and the report template
  .claude/skills/     /setup-check /update-kit /custom-block /design for Claude Code
  .agents/skills/     The same as $commands for Codex
```

Learners clone `main`, so they can update with `git pull`. Their own work lives in ignored folders, so updates never conflict. Tags (`v0.1.0`, `v0.2.0`, `v0.3.0` and so on) are restore points.

Maintainers: see [MAINTAINING.md](MAINTAINING.md) before pushing to `main`.

Skills are project-local, and nothing is installed globally. The setup check may install Node and the Notion CLI, but only after the learner agrees to each install, and only from official sources. See [TESTED.md](TESTED.md) for what has been verified.

## License

MIT. See [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md). The examples build on [mf-consulting-opensource/notion-custom-blocks](https://github.com/mf-consulting-opensource/notion-custom-blocks), which is also MIT.
