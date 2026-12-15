# Start here

Welcome to the Notion Custom Blocks Bootcamp kit. This first release has one job: a **10-minute setup check**, so you know your computer is ready before Thursday.

## 1 · Get the folder

Choose one:

- **Download (no Git needed):** [notion-custom-blocks-bootcamp-0.1.0.zip](https://github.com/mf-consulting-opensource/notion-custom-blocks-bootcamp/archive/refs/tags/v0.1.0.zip). Unzip it somewhere easy to find, for example inside your `Bootcamp` folder.
- **Clone with Git:**

  ```
  git clone --branch v0.1.0 https://github.com/mf-consulting-opensource/notion-custom-blocks-bootcamp.git
  ```

You don't need a GitHub account for either option. Git may print a note about "detached HEAD". That's expected and fine.

## 2 · Open it in your coding agent, locally

Open the folder that contains this `START-HERE.md` file:

- **Claude Code:** Claude Desktop → **Code** → choose this folder as a *local* folder. The terminal CLI works too: start `claude` from inside this folder.
- **Codex:** open this folder in the Codex app, or start `codex` from inside this folder.

The session needs to run on your own computer, not in a cloud sandbox.

## 3 · Run the setup check

| Your app | Type this |
|---|---|
| Claude Code | `/setup-check` |
| Codex | `$setup-check` |
| Anything else, or if the command isn't recognised | `Read START-HERE.md and run the setup check in guide/setup-check.md.` |

The agent will:

1. Build a tiny page with three made-up tasks and open it in your browser. Click one to make it today's focus, then tell the agent what changed.
2. Check your Node, npm and Notion CLI versions. This is read only: nothing is installed.
3. Ask a few questions. "Unsure" is a fine answer.
4. Write a short report to `my-setup/readiness.txt` and show it to you.

**Reply to the workshop email with that report.** If you get stuck before you have a report, just reply with the step where it stopped.

## What the report means

- **Local preview** is everything you need to prototype on Thursday. The check actually tests it.
- **Notion deployment** covers whether you'll be able to deploy to your own workspace later (Business or Enterprise plan, permission to create Workers). You answer these yourself and nothing is tested. You don't need any of it to take part: everyone prototypes locally, and deployment is demonstrated live.

## Your privacy

- Your files in `my-setup/` and `my-project/` stay on your computer. Git ignores them.
- Nobody needs your passwords, API keys, screenshots or work data. Please don't send them.
- The check never signs in, opens Notion, deploys or sends anything.

## Coming next

The workshop guide (`custom-block`) will arrive in a later release of this same repository. Until then, this kit contains only the setup check.
