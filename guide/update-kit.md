# Update the kit · shared guide

Use this when the learner asks to update the kit, or when the setup check finds an existing `notion-custom-blocks-ops` folder.

1. Work inside the `notion-custom-blocks-ops` folder.
2. **If it's a Git checkout** (a `.git` folder exists):
   - Run `git status --short`. Learner work in `initiatives/` and `my-setup/` is ignored and never shows up here.
   - If kit files show as modified, don't discard them. List them, explain that updating could conflict, and ask what to do. The safe default is to copy each changed file to `<name>.mine` before updating.
   - Run `git pull --ff-only`. Then summarise what changed in plain language. `git log --oneline -5` and the list of changed files are enough.
   - If the folder was cloned from a tag (a "detached HEAD"), run `git checkout main` first, then pull.
3. **If it isn't a Git checkout** (it came from a ZIP):
   - Download `https://github.com/mf-consulting-opensource/notion-custom-blocks-bootcamp/archive/refs/heads/main.zip` into a temporary folder and unpack it.
   - Copy the new files over the kit, but **never** touch `initiatives/` (apart from `initiatives/README.md` and `initiatives/_template/`) or `my-setup/`.
   - Delete the temporary download.
4. Read `VERSION` and tell the learner which version they're on now.
5. Never delete learner files. Never force-pull, reset or rebase.
