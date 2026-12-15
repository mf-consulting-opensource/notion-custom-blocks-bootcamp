# Setup check · shared guide

This is the single source for the setup check. `/setup-check` (Claude Code), `$setup-check` (Codex) and the plain-language prompt in START-HERE.md all lead here.

**Goal (about 10 minutes):** show the learner that their coding agent can build something in a local folder and that it works in their browser. Then record what they will need on Thursday, kept in two separate parts:

1. **Local preview.** This is everything needed to prototype. It gets tested here.
2. **Notion deployment.** This is needed only to deploy a block to a workspace. It is **self-reported** here and not tested.

Success in part 1 tells you nothing about part 2. Keep them separate in what you say and in the report.

## Rules for the agent

- Work only inside this kit folder. Write new files only to `my-setup/` (Git ignores this folder).
- Don't install, update or uninstall anything. Don't change settings, sign in, open Notion, access any workspace, deploy, publish or send anything.
- Never ask for passwords, tokens, API keys, email addresses, screenshots or work data. If the learner offers them, tell them you don't need them.
- If this is not a local session (for example, a cloud or web sandbox that can't open files on their computer), stop. Explain how to switch: in **Claude Desktop → Code**, choose a local folder. In the **Codex app**, open the folder locally. Then ask them to run the check again.
- Use plain language. Ask one small group of questions at a time. Accept "unsure" as an answer, and mark anything you didn't actually test as `unknown`.
- If the learner already did the emailed prep check and has a `readiness.txt`, offer to reuse it. In that case, only fill gaps. Don't make them repeat steps.

## Steps

### 1 · Confirm the local folder

Check that `START-HERE.md` exists in the current working folder. If it doesn't, the learner opened the wrong folder. Tell them to open the folder that contains `START-HERE.md`.

### 2 · Build the focus page

Create `my-setup/index.html`. If that file already exists, don't overwrite it. Ask whether to reuse it or to create `my-setup/index-2.html`.

- Use one standalone file with inline CSS and JavaScript. Use no external resources: no CDNs, fonts, images from the web or network calls.
- Show three fictional tasks, for example "Draft the weekly update", "Review the onboarding checklist" and "Plan Friday's demo".
- Each task has a button that chooses it as **today's focus**. Choosing a task shows it clearly as the focus. Choosing another task moves the focus. Choosing a focus doesn't complete anything.
- Make it readable and keyboard accessible.

Tell the learner how to open the file:

- macOS: `open my-setup/index.html`, or double-click the file in Finder.
- Windows: double-click the file in File Explorer, or run `start my-setup\index.html`.
- Linux: `xdg-open my-setup/index.html`.

You may run the open command for them if your permissions allow it. Then ask: **"Click a task's focus button. What changed on the page?"** Record yes, no or unsure.

If it doesn't work, give one hint and retry once. After that, record the result and move on. Don't spend the whole check on it.

### 3 · Check tools (read only)

- macOS or Linux: run `sh setup-check/check-tools.sh` and use its output.
- Windows or anything else: run `node -v`, `npm -v`, `ntn --version` and `git --version` one at a time. Treat a "not recognized" or "not found" error as `missing`.

Compare against these thresholds (from the Daylight example's `engines` field):

| Tool | Needed for | Minimum |
|---|---|---|
| Node | Thursday's local build | 22.23.4 (Node 24 LTS recommended) |
| npm | Thursday's local build | 10.9.9 (comes with Node) |
| ntn (Notion CLI) | Deployment only | any; may be missing today |
| Git | Optional, for cloning and updates | any; the ZIP download works without it |

If Node or npm is missing or below the minimum, say: *"That's fine for prototyping today. Before Thursday's build step, install Node 24 LTS from nodejs.org. If you'd like help, bring it to the setup clinic."* Don't install anything yourself.

### 4 · Ask the learner (one message, "unsure" is fine)

1. Which computer are you on: macOS, Windows or Linux?
2. Which coding app: Claude Code (Claude Desktop → Code, or the CLI), Codex, or something else?
3. Does your Notion workspace use the Business or Enterprise plan?
4. Do you know whether you're allowed to create Workers in that workspace (for example, as an owner, or with an admin's approval)?
5. Can you edit a test page there?
6. Which workflow would you like to improve? If nothing comes to mind, we'll build a start page that helps you choose your first task.
7. What's the first thing you'd like help with?

Remind them not to share company names or private work details. A short description is enough.

### 5 · Write and show the report

Copy `setup-check/readiness-template.txt` to `my-setup/readiness.txt` and fill it in. Add the kit version from `VERSION`. Leave out names, email addresses, company names, file paths, usernames and raw command output.

Show the finished report in the chat. Tell the learner to copy it into their reply to the workshop email. **Don't send it yourself.**

End by saying which part is ready:

- **Local preview ready:** the focus change was seen, and Node and npm are OK.
- **Prototyping ready, build later:** the focus change was seen, but Node or npm needs an update before Thursday's build.
- **Needs help:** say the first step that didn't work, in one line.

Remind them that the Notion deployment answers are self-reported. They don't block the workshop: everyone can prototype locally, and deployment is demonstrated live.
