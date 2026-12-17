# Handoff (for the agent)

Write `my-project/HANDOFF.md` (demo mode: `my-project/demo/HANDOFF.md`) at every step boundary and before the learner takes a break. Overwrite it; it is a snapshot, not a diary. Under 40 lines. Template:

```markdown
# Handoff · <date, time>
Mode: normal | demo        Project: Daylight | <their bounded workflow>
Last verified step: <number · name> — <what was observed, e.g. "npm run check passed 16:31; learner changed focus twice in preview">
Next action: <one concrete sentence the next session starts with>

## Decisions (learner's words)
- First view: …   - Focus interaction: …   - Chosen prototype: <file + variant> because …

## Files
- my-project/brief.md · prototypes/… · design-rules.md · data-map.md · PLAN.md · app/…

## Last checks
- <command> → <result> (<time>)

## Open
- <unresolved issue or missing port>
```

Never include tokens, passwords, account names, workspace or page IDs, page URLs, terminal dumps or transcript excerpts. Record deployment only as "deployed: yes/no, by whom, date" and never repeat a deployment because a note says it is pending; check the real state first.

## Resuming in a fresh session

The learner types the same command (`/custom-block`, `$custom-block`, or the plain start message). You read `HANDOFF.md`, then verify: do the files exist, does the last check still pass? Say what you found in two sentences and propose the next action. If the note disagrees with the files, the files win; say so.

Recommend a fresh session when moving from prototype to build (after step 4) or when the learner returns later. Before they leave, make sure HANDOFF.md is current and tell them the exact command to resume.
