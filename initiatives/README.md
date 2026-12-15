# Initiatives

Each custom block or app you build gets its own folder here. Everything in this folder is yours. Git ignores it, so kit updates never touch your work. Only this README and `_template/` come from the kit.

## Naming

`YYYY-MM-short-name`, in lowercase with hyphens. Examples: `2026-12-daylight`, `2027-01-weekly-review`.

## Layout

Your agent starts each new initiative by copying `_template/`:

```
2026-12-daylight/
  README.md       The brief: who uses it, in which moment, and what counts as success
  decisions.md    Design rules, the chosen variant, and how the data maps to Notion
  prototypes/     Standalone HTML prototypes. Keep every variant and never overwrite one
  block/          The real custom block (Worker project), once you build it
  HANDOFF.md      Last verified step, open issues and the exact next action
```

## Rules for agents

- Create one folder per initiative. Never mix two ideas in one folder.
- Keep prototypes side by side, as `v1-list.html`, `v2-reveal.html` and so on. Don't delete a variant the learner hasn't rejected.
- Update `HANDOFF.md` at every milestone, so a fresh session can continue without starting over.
- Keep secrets, tokens, workspace IDs and real customer data out of these files.
- Never deploy or write to Notion without the learner's explicit yes for that specific action.
