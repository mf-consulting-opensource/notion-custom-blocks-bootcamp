# Start here

Welcome to the Notion Custom Blocks Bootcamp kit. This release does one job: it gets your computer **fully ready for Thursday** in about 15–25 minutes, then writes a short report you email back to us.

## The easy way: one prompt

1. Open **Claude Desktop → Code** and choose a new, empty local folder called `Bootcamp`. Or open that folder in the **Codex app**.
2. Paste this prompt:

> Set up my computer for the Notion Custom Blocks Bootcamp. Download the workshop kit from https://github.com/mf-consulting-opensource/notion-custom-blocks-bootcamp (release v0.2.0) directly into this folder, not into a subfolder. Then read START-HERE.md and run the setup check in guide/setup-check.md with me. Ask me before you install anything or sign in.

That's it. The agent takes you through the rest. Codex may ask you to approve the download, because it writes hidden `.git` and `.agents` folders. Please allow it.

## Already have the folder?

If you downloaded or cloned this kit yourself, open it as a local folder and type:

| Your app | Type this |
|---|---|
| Claude Code | `/setup-check` |
| Codex | `$setup-check` |
| Anything else | `Read START-HERE.md and run the setup check in guide/setup-check.md.` |

Download: [notion-custom-blocks-bootcamp-0.2.0.zip](https://github.com/mf-consulting-opensource/notion-custom-blocks-bootcamp/archive/refs/tags/v0.2.0.zip). Or clone with `git clone --branch v0.2.0 https://github.com/mf-consulting-opensource/notion-custom-blocks-bootcamp.git` (Git may print a note about "detached HEAD", which is fine). You don't need a GitHub account.

## What the agent will do

1. **Build a tiny page** with three made-up tasks and open it. Click one to make it today's focus, then tell the agent what changed.
2. **Install or update your tools**: Node (version 22.23.4 or newer) and the Notion CLI, `ntn`. It asks you before each install, and it uses only the official installers.
3. **Connect to Notion.** If you aren't logged in yet, `ntn login` opens your browser so you can sign in and choose the workspace you'll use for the workshop. The agent then checks that this workspace lets you create Workers and custom blocks.
4. **Optional:** suggest browser control (the Claude in Chrome extension) so Claude can see your prototypes. You don't need it.
5. **Write a short report** to `my-setup/readiness.txt` and show it to you.

**Please email that report to hello@matthiasfrank-consulting.com**, whether everything worked or not. We use it to help you before Thursday.

## Good to know

- **Use a local session.** Claude Desktop → Code, the Claude Code CLI, or the Codex app on your own computer. Cloud sessions and Claude Cowork can't install tools on your computer.
- **Can't deploy to your workspace?** You can still do the whole workshop. Everyone prototypes locally, and deployment is demonstrated live. The report tells us what's blocking you, for example your plan or a missing admin permission.
- **Your privacy:** the agent never asks for passwords, tokens or login codes. Passwords go into your browser or the system's own prompt, never into the chat. The report leaves out names, workspace names and file paths. Your files in `my-setup/` stay on your computer.
- **Stuck?** Email us the step where it stopped, or come to the optional setup clinic mentioned in your workshop email.

## Coming next

The workshop guide (`custom-block`) arrives in a later release of this repository.
