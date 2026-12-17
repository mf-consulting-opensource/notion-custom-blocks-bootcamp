# Update the kit · shared guide

Use this when the learner says **"Update my kit."** (or "update the kit", "get the newest materials", `/update-kit`, `$update-kit`), or when the setup check finds an existing `notion-custom-blocks-ops` folder.

This often runs live in the workshop, with everyone updating at once. Be quick, and **don't ask questions** unless step 2b applies. The learner's work in `initiatives/`, `my-setup/` and the root `BRAND.md`, `DESIGN.md` and `design-guide.html` is ignored by Git, so an update never touches it.

1. Work inside the `notion-custom-blocks-ops` folder (the one with `START-HERE.md`).
2. **If it's a Git checkout** (a `.git` folder exists):
   a. If `git branch --show-current` prints nothing (the folder was cloned from a tag), run `git checkout main`.
   b. Run `git status --short`. If it's empty, go straight to step c. If kit files show as modified, keep the learner's version safe without asking: copy each one to `<name>.mine` next to it, then run `git checkout -- <file>` for that file. Tell the learner which `.mine` files you made.
   c. Run `git pull --ff-only`. **In Codex**, the sandbox protects `.git`, so request approval to run this one command outside the sandbox, and tell the learner to allow it. If the pull fails for any other reason (network, no approval), say so in one line, give the learner `git pull --ff-only` to run in a terminal in this folder, and stop. Never force-pull, reset or rebase.
3. **If it isn't a Git checkout** (it came from a ZIP):
   - Download `https://github.com/mf-consulting-opensource/notion-custom-blocks-bootcamp/archive/refs/heads/main.zip` into a temporary folder and unpack it.
   - Copy everything over the kit, **including the hidden `.claude` and `.agents` folders**. Never touch `initiatives/` (apart from `initiatives/README.md` and `initiatives/_template/`), `my-setup/`, `BRAND.md`, `DESIGN.md` or `design-guide.html`.
   - Delete the temporary download.
4. Summarise what's new in at most three short bullets, in plain language. `git log --oneline` since the old version, or the list of new folders, is enough.
5. End with exactly these two lines, using the version from `VERSION`:

   **✅ Your kit is up to date: <version>.**
   Now start a new session in this same folder, so your agent loads the new skills.

   If nothing changed, still end with the same two lines, and say "nothing new" in step 4.

Never delete learner files.
