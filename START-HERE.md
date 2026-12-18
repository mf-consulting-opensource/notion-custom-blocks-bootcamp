# Start here

This is your **Notion Custom Blocks ops folder**, `notion-custom-blocks-ops`. Keep it. It holds the bootcamp materials, and every custom block you build later gets its own folder in `initiatives/`.

## First time: one prompt

Open **Claude Desktop → Code** in any local folder. A folder for your projects is ideal, and an empty new folder works too. Or use the **Codex app**. Then paste:

> Set up my computer for the Notion Custom Blocks Bootcamp. If this folder is called notion-custom-blocks-ops or contains one, use that and update it. Otherwise create notion-custom-blocks-ops here if this is a sensible place for projects; if it isn't (for example my home folder, Desktop or Downloads), suggest a place in Documents and ask me first. Get the kit with: git clone https://github.com/mf-consulting-opensource/notion-custom-blocks-bootcamp.git notion-custom-blocks-ops (if Git is missing, download https://github.com/mf-consulting-opensource/notion-custom-blocks-bootcamp/archive/refs/heads/main.zip and unpack it as notion-custom-blocks-ops instead). Then read START-HERE.md in that folder and run the setup check in guide/setup-check.md with me. Ask me before you install anything or sign in.

The agent finds a good place for the folder, downloads the kit, builds a tiny test page, installs or updates Node and the Notion CLI (asking you first), asks you to run `ntn login` in Terminal to sign in to Notion, and checks that your workspace can deploy custom blocks. Codex may ask you to approve the download, because it writes hidden `.git` and `.agents` folders. Please allow it.

At the end, **please email the short report to hello@matthiasfrank-consulting.com**, whether everything worked or not.

## Every time after that

Open the `notion-custom-blocks-ops` folder itself in Claude Desktop → Code or Codex.

| What you want | Claude Code | Codex | Any agent |
|---|---|---|---|
| Check or repair your setup | `/setup-check` | `$setup-check` | "Run the setup check in guide/setup-check.md." |
| Make a local screenshot with fictional data | `/shareable` | `$shareable` | "Follow guide/shareable.md to make a safe demo screenshot." |
| Get the newest workshop materials | `/update-kit` | `$update-kit` | "Update my kit." Then start a new session in the same folder |

## In the workshop: just say it

Open the `notion-custom-blocks-ops` folder in Claude Desktop → Code or Codex and type one of these sentences:

| Room | Say | What happens |
|---|---|---|
| 1 · Demo | "Walk me through the custom block demo." | Five quick questions (the fifth: where in Notion) → it builds, checks and deploys to a new private page or under the page you name, with no more questions. If your workspace can't deploy, the local preview is your result |
| 2 · Prototype | "Help me prototype my start page." | It asks wildly different or fine-tuned, plus any loose design thoughts (or skip). It builds 4 versions and a switcher; wait for Ready, then flip through with the bar at the bottom and talk through your reactions. Pick one and say why |
| 3 · Your own | "Help me build my own custom block." | The agent grills you in short rounds of numbered questions with defaults (answer them all at once, talking is fine), shows prototypes while it asks, checks your existing databases first and builds with you |
| 3 · Challenge | "Build a social scheduler" | A bigger brief: an ideas database, a content calendar with drag and drop, and simulated publishing. Real posting through Buffer is a next step at home |
| Design guide | "Help me set up my design guide." | Writes `BRAND.md` and `DESIGN.md`, so every block you build looks consistent |

Shortcuts: `/custom-block demo`, `/custom-block prototype`, `/custom-block` and `/design` in Claude Code; `$custom-block demo`, `$custom-block prototype`, `$custom-block` and `$design` in Codex.

**At home:** say the same sentence again and the agent picks up where you left off. When you're ready to put a block into your workspace, say "Help me deploy my custom block." It asks for the page and your go before it changes anything in Notion.

## What's in here

| Folder | What it holds |
|---|---|
| `initiatives/` | Your own custom blocks, one folder each. Kit updates never touch them |
| `my-setup/` | Your setup report. It stays on your computer |
| `guide/` | The instructions your agent follows |
| `starter/`, `assets/`, `briefs/` | The starter block, landscape pictures and the demo brief. Your agent copies from them |
| `rescue/`, `compare/`, `finish/`, `scheduler/`, `cards/` | Checkpoints if you get stuck, the reveal, deploying at home, the transfer challenge and printable cards |
| `design/` | Templates for your design guide |
| `bootcamp/` | The workshop overview |

## Good to know

- **Use a local session.** Claude Desktop → Code, the Claude Code CLI or the Codex app on your own computer. Claude Cowork and cloud sessions can't install tools on your computer.
- **Can't deploy to your workspace?** You can still do the whole workshop. Everyone prototypes locally, and deployment is demonstrated live.
- **Privacy:** your agent never asks for passwords, tokens or login codes. Passwords go only into your browser or the system's own prompt. The report leaves out names, workspace names and file paths.

Agents: after setup, read `guide/START.md` and follow it. If the learner says "demo", follow `guide/demo.md`. For the design guide, follow `.claude/skills/design/SKILL.md`.
