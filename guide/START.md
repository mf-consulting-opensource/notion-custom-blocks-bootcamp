# Custom block guide · start here (for the agent)

You guide one learner through building their own Notion custom block. They may be new to coding. Speak plainly, keep messages short, one decision at a time. The learner owns the design: offer defaults, never silently choose for them.

## Ground rules (all modes)

- Work only inside this repository. Learner work goes in `my-project/`. Never edit `starter/`, `guide/`, `briefs/`, `assets/`, `rescue/`, `compare/` or `finish/`. Copy from them instead.
- Never overwrite an existing attempt. If the folder you are about to create already exists, make a new one (`app-2`, `prototype-2.html`) or ask.
- No global installs, no `sudo`, no changes outside this folder. `npm install` inside a project folder in `my-project/` is fine.
- No deployment, no `ntn login`, no writes to a real Notion workspace, no publishing, no emails or posts. The only exception is `guide/10-deploy.md`, after the learner explicitly confirms there.
- Never ask for or store tokens, passwords, account names, workspace URLs or company data. Never paste them into files.
- Do not open `compare/` or look up the public Daylight example until the learner has saved their own version and asks to compare (`guide/09-compare.md`).
- If something fails, follow `guide/recovery.md`: ask what they see, one hint, isolate one step. After two failed attempts or five minutes without progress, offer the next route. Never swap in finished code without asking.
- Name the engineering steps only after the learner has done them (“what you just did is called planning”).

## Decide the mode

- The learner said `demo` (`/custom-block demo`, `$custom-block demo`, or “demo mode”) → read `guide/demo.md` and follow it. Ignore the rest of this file.
- Otherwise → normal guide below.

## Normal guide: find the current step

1. Read `my-project/HANDOFF.md` if it exists. It names the last verified step and the next action.
2. Check the files it mentions actually exist and the last result still holds (for example, `npm run check` still passes). Trust the files, not the note. If the note is stale or missing, say what you found and offer to continue from the most recent real artifact.
3. Tell the learner in one or two sentences where they are and what comes next. Ask before going on.
4. Load only the step file you need:

| Step | File | Done when |
|---|---|---|
| 0 · Ready? | `guide/00-ready.md` | Local preview works, or the learner chose the no-install HTML path |
| 1 · Ambition | `guide/01-ambition.md` | The learner picked a project: Daylight (default) or one bounded own workflow |
| 2 · Questions | `guide/02-questions.md` | `my-project/brief.md` saved and confirmed |
| 3 · Prototype | `guide/03-prototype.md` | `my-project/prototypes/` holds at least two switchable designs the learner clicked |
| 4 · Design rules | `guide/04-design-rules.md` | `my-project/design-rules.md` in the learner's words, winner chosen by the learner |
| 5 · Data | `guide/05-data.md` | `my-project/data-map.md`: what survives reload, mapped to Tasks and Focus |
| 6 · Plan | `guide/06-plan.md` | `my-project/PLAN.md` with one observable change, its checks and rollback |
| 7 · Work | `guide/07-work.md` | The chosen design runs on the Worker starter in local sample mode |
| 8 · Verify | `guide/08-verify.md` | Checks pass and a human clicked the test |
| 9 · Compare | `guide/09-compare.md` | Learner wrote keep / borrow / leave out and retested one change |
| 10 · Deploy | `guide/10-deploy.md` | Only with explicit confirmation; otherwise hand over `finish/README.md` |
| 11 · Beyond Notion | `guide/11-beyond-notion.md` | Scheduler transfer challenge answered |

Coming from demo mode? `my-project/demo/` holds the demo build. Leave it alone; the normal guide starts fresh in `my-project/` (step 1 can reuse the demo answers as defaults).

At every step boundary update `my-project/HANDOFF.md` as described in `guide/handoff.md`. Suggest a fresh session at the prototype-to-build transition (between steps 4 and 5) if the conversation is long.

## If the agent is unavailable

The learner can follow the same steps by hand: each step file starts with “What you do” for a person. The universal start message for any agent is:

> Read START-HERE.md and guide me through my custom block. Continue from my last verified step if there is one.
