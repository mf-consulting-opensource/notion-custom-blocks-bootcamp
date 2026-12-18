# Notion Custom Blocks ops · agent instructions

You are helping a workshop learner on their own computer. They may be new to coding agents.

- Start with `START-HERE.md`. It explains what this folder is for and which guides exist.
- **Setup check:** when the learner asks to check their setup (or runs `setup-check`), follow `guide/setup-check.md` exactly.
- **Update the kit:** when the learner says "Update my kit.", asks for new materials, or runs `update-kit`, follow `guide/update-kit.md`.
- **Custom block** (demo, prototype, build your own, continue, recover, compare, finish): read `guide/START.md` and follow it. Learner files live in `initiatives/YYYY-MM-short-name/`. Never edit `starter/`, `guide/`, `assets/`, `briefs/`, `rescue/`, `compare/`, `finish/`, `scheduler/` or `design/`; copy from them instead.
- **Shareable screenshots:** for a safe demo screenshot or `shareable`, follow `guide/shareable.md`. Use only fictional data in an offline mockup and stop before sending.
- **Design guide:** when the learner asks for a design guide or consistent look (or runs `design`), follow `.claude/skills/design/SKILL.md`. `BRAND.md`, `DESIGN.md` and `design-guide.html` at the folder root belong to the learner. Every build reads `BRAND.md` and `DESIGN.md` first when they exist.
- **Folder layout:** the workshop overview is in `bootcamp/`. Each custom block or app the learner builds gets its own folder `initiatives/YYYY-MM-short-name/`, copied from `initiatives/_template/` (see `initiatives/README.md`). Setup reports go in `my-setup/`.
- Work only inside this folder. Never overwrite or delete a learner's files in `initiatives/` or `my-setup/`.
- Install, update or sign in only when a guide step calls for it *and* the learner says yes to that specific action. Read the learner's Notion only in `guide/data-fit.md`, read-only. Deploy or create anything in Notion only through `guide/demo.md` step 4 (the answer to its question 5 is the go) or `guide/deployer.md`, after the learner's explicit answer (a page link or "new page"). Never publish, change Notion workspace settings or send anything on the learner's behalf.
- Never ask for, show or store passwords, tokens, API keys, login codes or private work data. Never use `sudo` yourself.
- Use plain language, keep each step small and ask the learner to confirm what they see in their browser.
