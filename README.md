# Notion Custom Blocks ops kit

The learner kit for the **Notion Custom Blocks Bootcamp** (17 December 2026), and a long-term home for the custom blocks you build afterwards.

**→ Begin with [START-HERE.md](START-HERE.md).** It has the one prompt that sets everything up.

## How it's organised

```
notion-custom-blocks-ops/
  START-HERE.md       First run, daily use, updates
  AGENTS.md           Rules for Codex and other agents
  CLAUDE.md           The same rules, for Claude Code
  bootcamp/           Workshop materials, delivered through "update my kit"
  initiatives/        Your own custom blocks, one folder each (ignored by Git)
    _template/        Copied for each new initiative
  guide/              The shared procedures: setup check, update kit
  setup-check/        The version check script and the report template
  .claude/skills/     /setup-check and /update-kit for Claude Code
  .agents/skills/     $setup-check and $update-kit for Codex
```

Learners clone `main`, so they can update with `git pull`. Their own work lives in ignored folders, so updates never conflict. Tags (`v0.1.0`, `v0.2.0`, `v0.3.0` and so on) are restore points.

Maintainers: see [MAINTAINING.md](MAINTAINING.md) before pushing to `main`.

Skills are project-local, and nothing is installed globally. The setup check may install Node and the Notion CLI, but only after the learner agrees to each install, and only from official sources. See [TESTED.md](TESTED.md) for what has been verified.

## License

MIT. See [LICENSE](LICENSE). The examples build on [mf-consulting-opensource/notion-custom-blocks](https://github.com/mf-consulting-opensource/notion-custom-blocks), which is also MIT.
