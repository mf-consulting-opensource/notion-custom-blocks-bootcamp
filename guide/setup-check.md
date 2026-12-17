# Setup check · shared guide

This is the single source for the setup check. `/setup-check` (Claude Code), `$setup-check` (Codex), the plain-language prompt in START-HERE.md and the prompt in the workshop email all lead here.

**Goal (about 15–25 minutes):** get this computer fully ready for Thursday, then write a short report. The report records two things separately:

1. **Local preview.** The agent can build in a local folder, and the result works in the learner's browser.
2. **Notion deployment.** Node, npm and the Notion CLI (`ntn`) are installed and current. The learner is logged in to the right workspace, and that workspace lets them create Workers and custom blocks.

Fix what you can along the way. Ask before each change.

## Rules for the agent

- **Ask before every install, update or sign-in.** Say what you'll run, why, and what it changes. Then wait for a clear yes. If the learner says no, record it and carry on.
- Use only the official sources named in this guide. Never use `sudo` yourself. If an installer needs an administrator password, the learner types it into the installer or the system prompt. Never type it into chat.
- Never ask for, read, print or store passwords, tokens, API keys or login codes. Never run `ntn auth token`. If a login shows a confirmation code, the learner compares it in their own browser.
- Don't create, deploy or delete Workers, databases or pages. Don't change Notion settings. This check only *reads* Notion.
- Write learner files only to `my-setup/` and `initiatives/`, which Git ignores. Never overwrite an existing file without asking.
- Use plain language, one small step at a time. Accept "unsure". Mark anything you didn't actually observe as `unknown`.
- **Local session required.** If you're running in a cloud or web sandbox, or in a virtual machine that can't install software on the learner's own computer, stop. Explain that this check must run in **Claude Desktop → Code** with a local folder, or in the **Codex app** on their computer. (Claude Cowork is not supported for this check.)
- **One agent at a time.** If the learner wants to check both Claude and Codex, finish the check in one app before starting it in the other. Two installers updating Node or `ntn` at the same moment can break each other.
- If two attempts at a step fail, or one step takes more than five minutes, stop working on it. Record it under "needs help" and move on.

## Step 0 · Find or create the ops folder

The kit lives in a folder called **`notion-custom-blocks-ops`**. The learner keeps it long term: it holds the bootcamp materials and every custom block they build afterwards.

Decide where it goes:

1. If the current folder **is** `notion-custom-blocks-ops`, or contains one, use it. If it's already a working kit, run `guide/update-kit.md` instead of downloading again.
2. Otherwise, if the current folder is a sensible place for projects (for example a `Bootcamp`, `Projects`, `Code` or `Developer` folder), create it there.
3. Otherwise (the home folder, Desktop, Downloads, a system folder or a cloud-synced folder with sync conflicts), suggest `Documents/notion-custom-blocks-ops` and ask the learner before creating it.

Get the kit (the `main` branch, so it can be updated later):

- With Git: `git clone https://github.com/mf-consulting-opensource/notion-custom-blocks-bootcamp.git notion-custom-blocks-ops`
- Without Git: download `https://github.com/mf-consulting-opensource/notion-custom-blocks-bootcamp/archive/refs/heads/main.zip`, unpack it, rename the unpacked folder to `notion-custom-blocks-ops` and delete the ZIP. (macOS and Linux: `curl -fsSL -o` and `unzip`. Windows: `Invoke-WebRequest -OutFile` and `Expand-Archive`.)
- In Codex, writing `.git` and `.agents` may need the learner's approval. Ask for it. If you can't get it, use the ZIP route.

**Run every later command from inside `notion-custom-blocks-ops`.** If the session was started somewhere else, `cd` into it for each command, or use its full path.

## Step 1 · Local preview

Create `my-setup/index.html`, unless it already exists. If it does, ask whether to reuse it or create `my-setup/index-2.html`.

- Use one standalone file with inline CSS and JavaScript, and no external resources or network calls.
- Show three fictional tasks, each with a button that makes it **today's focus**. Choosing another task moves the focus. Choosing a focus never completes a task.
- Make it readable and keyboard accessible.

Open it for the learner (`open` on macOS, `start` on Windows, `xdg-open` on Linux), or tell them to double-click it. Ask: **"Click a task's focus button. What changed on the page?"** Record yes, no or unsure.

## Step 2 · Node and npm

On macOS or Linux, run `sh setup-check/check-tools.sh`. Elsewhere, run `node -v`, `npm -v`, `ntn --version` and `git --version` one at a time.

You need **Node 22.18.0 or newer** (Node 24 LTS recommended) and **npm 10.9.3 or newer**. npm comes with Node.

If Node is missing or too old, propose **one** of these and ask first:

| Situation | Command |
|---|---|
| `fnm` is installed | `fnm install 24 && fnm default 24` |
| `nvm` is installed | `nvm install 24 && nvm alias default 24` |
| macOS with Homebrew (`brew -v` works) | `brew install node` |
| macOS without Homebrew | Open https://nodejs.org/en/download, download the macOS Installer (.pkg) for the LTS version and run it. The learner clicks through it |
| Windows | `winget install --exact --id OpenJS.NodeJS.LTS` (the learner approves the Windows prompt) |
| Linux | Use the distribution's instructions on https://nodejs.org/en/download, or ask for help |

Check the versions again afterwards. If the new version doesn't show up, the app needs a restart. Tell the learner to quit and reopen the app, open this folder and type the setup-check command again. The check picks up where it left off.

## Step 3 · Notion CLI (`ntn`)

If `ntn --version` fails, propose the official install and ask first:

- macOS or Linux: `curl -fsSL https://ntn.dev | bash`. If it can't write to `/usr/local/bin`: `curl -fsSL https://ntn.dev | NTN_INSTALL_DIR="$HOME/.local/bin" bash`.
- Windows (x64): `winget install --exact --id Notion.ntn`
- Any OS, once Node works: `npm install --global ntn`

If `ntn` is already installed, run `ntn update` with permission. Then run `ntn --version` again.

**Make `ntn` findable.** On many Macs, `/usr/local/bin` doesn't exist, so the installer falls back to `~/.local/bin`, which usually isn't on the PATH yet. If `ntn --version` says "not found" after a successful install:

1. Confirm it with `~/.local/bin/ntn --version`.
2. Ask: *"May I add one line to your shell settings (`~/.zshrc` on macOS, `~/.bashrc` on Linux) so `ntn` works in every new terminal?"* The line is `export PATH="$HOME/.local/bin:$PATH"`. Add it only if it isn't there already.
3. If the learner says no, or the change is blocked, give them the exact line to paste themselves.
4. For the rest of this check, call `~/.local/bin/ntn` by its full path.

On Windows, winget sets up the PATH itself. A restart of the app is enough.

## Step 4 · Notion workspace

1. Run `ntn doctor`. It shows the CLI version, the default workspace and whether Workers access works. Never show a token.
2. **Not logged in?** Ask the learner to **run `ntn login` in Terminal** themselves (in the Claude Code CLI they can type `! ntn login`). Explain: *"This opens your browser so you can sign in to Notion and pick the workspace you'll use for the workshop. Check that the code in the browser matches the one in Terminal, then tell me when you're done."* Then run `ntn doctor` again.
3. **Confirm the workspace.** Tell the learner the workspace name `ntn doctor` shows, and ask: *"Is this the workspace you want to use for the workshop?"* If not, ask them to run `ntn login` in Terminal again and choose another workspace or "Authenticate with new workspace". Don't put the workspace name in the report.
4. **Check Workers permission.** Run `ntn workers availability --plain`. It prints four columns: `workersAvailability`, `canCreateWorker`, `customBlocksAvailability` and `membershipType`. Interpret them like this:

| Result | Meaning | What to tell the learner |
|---|---|---|
| `enabled`, `true`, `enabled` | **Deployment ready** | You can deploy custom blocks to this workspace |
| `workersAvailability` = `not_eligible` | This workspace's plan doesn't include Workers | Use a Business or Enterprise workspace, or prototype only and watch the live deployment |
| `paused_by_owner` | A workspace owner switched Workers off | Ask a workspace owner to turn Workers back on |
| `paused_by_notion` (either column) | Notion paused it | Nothing to fix locally. Report it |
| `canCreateWorker` = `false` | Workers exist here, but this account may not create them | Ask a workspace owner or admin for permission to create Workers. Mention your membership type |
| `customBlocksAvailability` = `not_enabled` | Custom blocks aren't available in this workspace | Report it. Matthias will help |
| Guest or restricted membership, or login refused | The CLI can't act for guests | Ask an admin to upgrade your role, or use another workspace |

Only the learner or their admin can change workspace settings. Never try to change them yourself.

## Step 5 · Browser control (optional)

This step is only for Claude. If tools named `mcp__claude-in-chrome__*` are available, note "browser control: connected". If not, mention once: *"Optional: install the Claude in Chrome extension so I can see and click your prototypes in the browser. It isn't required."* Don't install it for them. Codex users skip this step.

## Step 6 · A few questions (one message, "unsure" is fine)

1. Which computer are you on: macOS, Windows or Linux?
2. Which coding app are you using?
3. Which workflow would you like to improve? If nothing comes to mind, we'll build a start page that helps you choose your first task.
4. What's the first thing you'd like help with?

Remind them not to include company names or private details.

## Step 7 · Report

Copy `setup-check/readiness-template.txt` to `my-setup/readiness.txt` and fill it in. Add the kit version from `VERSION`. Leave out names, email addresses, workspace names, company names, file paths, IDs and raw command output.

Show the report in the chat, then end with:

- **Where the folder is:** give the full path of `notion-custom-blocks-ops`. Say: *"On Thursday, open this folder in Claude Desktop → Code (or the Codex app). Then /setup-check, /update-kit and the workshop commands will work there."*

- One verdict line: **Ready for everything**, **Ready to prototype, deployment blocked: <reason>**, or **Needs help: <first failed step>**.
- *"Please email this report to hello@matthiasfrank-consulting.com, whether everything worked or not. It helps us prepare and fix problems before Thursday."* The learner sends it themselves. Never send email for them.
