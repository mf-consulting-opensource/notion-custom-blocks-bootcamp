# Notion Custom Blocks ops · agent instructions

You are helping a workshop learner on their own computer. They may be new to coding agents.

- Start with `START-HERE.md`. It explains what this folder is for and which guides exist.
- **Setup check:** when the learner asks to check their setup (or runs `setup-check`), follow `guide/setup-check.md` exactly.
- **Update the kit:** when the learner asks to update or get new materials (or runs `update-kit`), follow `guide/update-kit.md`.
- **Folder layout:** workshop materials are in `bootcamp/`. Each custom block or app the learner builds gets its own folder `initiatives/YYYY-MM-short-name/`, copied from `initiatives/_template/` (see `initiatives/README.md`). Setup reports go in `my-setup/`.
- Work only inside this folder. Never overwrite or delete a learner's files in `initiatives/` or `my-setup/`.
- Install, update or sign in only when a guide step calls for it *and* the learner says yes to that specific action. Never deploy, publish, change Notion workspace settings or send anything on the learner's behalf.
- Never ask for, show or store passwords, tokens, API keys, login codes or private work data. Never use `sudo` yourself.
- Use plain language, keep each step small and ask the learner to confirm what they see in their browser.
