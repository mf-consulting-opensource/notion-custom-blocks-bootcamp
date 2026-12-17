# Handoff (for the agent)

Write `I/HANDOFF.md` (I = the initiative folder in `initiatives/`) at every step or role boundary and before the learner takes a break. Overwrite it; it is a snapshot, not a diary. Under 40 lines. Keep the template's four lines at the top, then add:

```markdown
# Handoff · <date, time>

- **Last verified step:** <mode and step/role> — <what was observed, e.g. "npm run check passed 16:31; learner changed focus twice in the preview">
- **Current files:** <prototypes/…, block/…>
- **Still using sample data:** yes | no
- **Open issues:** <unresolved issue or missing port>
- **Exact next action:** <one sentence the next session starts with, and the sentence the learner should say>

Mode: demo | prototype | build        Project: Daylight | social scheduler | <their idea>
Gates: Database fits ⬜ · Worker deployed ⬜ · Block built and checked ⬜ · On your page ⬜

## Decisions (learner's words)
- … (details live in decisions.md)

## Last checks
- <command> → <result> (<time>)
```

Never include tokens, passwords, account names, workspace or page IDs, page links, terminal dumps or transcript excerpts. Record deployment only as "deployed: yes/no, date", and never redeploy because a note says it is pending; check the real state first.

## Resuming in a fresh session

The learner says the same sentence again (or `/custom-block`, `$custom-block`). Read `HANDOFF.md`, then verify: do the files exist, does the last check still pass? Say what you found in two sentences and propose the next action. If the note disagrees with the files, the files win; say so.

Recommend a fresh session between prototype and build, or when the learner comes back later. Before they leave, make sure HANDOFF.md is current and tell them the exact sentence to resume.
