# Maintaining this kit

For people who change this repository. Learners can ignore this file.

## Releases

- **`main` is live.** Learners clone `main`, and `/update-kit` pulls from it. Anything pushed to `main` reaches every learner on their next update, so push only material you've rehearsed.
- **Tags are restore points.** Tag each tested state (`v0.3.0`, `v0.4.0`, …). Never move or delete a published tag: GitHub turns its release back into a draft, and the archive ZIP may serve the old content for a while.
- **Learner work is never tracked.** `initiatives/*` (apart from `README.md` and `_template/`) and `my-setup/` are ignored, so updates always fast-forward. Keep it that way: new learner output goes into ignored folders.

## Adding a workshop guide or skill

1. Put the shared procedure in `guide/<name>.md`.
2. Add two thin entry points: `.claude/skills/<name>/SKILL.md` and `.agents/skills/<name>/SKILL.md`. Both point to the guide.
3. Add one line each to `AGENTS.md` and `CLAUDE.md` (keep them identical), plus the table in `START-HERE.md`.
4. Workshop materials go in `bootcamp/`. Anything a learner builds goes in `initiatives/YYYY-MM-name/`, copied from `_template/`.

## Before you push to main

- **Rehearse the learner path** in a fresh folder with Claude Code and Codex: the first-run prompt, `/setup-check` and `/update-kit` with a learner file present in `initiatives/`. Record the results in `TESTED.md`. Keep "verified" and "not exercised" apart.
- **Prompts that fetch things name the exact command.** A vague "download the kit" makes agents improvise (`gh`, tarballs, subfolders).
- **Privacy scan:** no names, private emails, meeting links, local paths, workspace IDs or tokens.
- **Verify publicly:** clone anonymously (empty HOME, no credential helper) and compare the result with your local tree.
- Commit with the GitHub noreply address.
