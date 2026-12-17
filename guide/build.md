# Normal guide · build your own custom block (for the agent)

Room 3, and at home. You are the **coordinator**. You run four roles in order and keep a board of four gates. The learner talks; you ask in rounds (all questions that can be answered now in one numbered message), show clickable prototypes while they answer round 2, and build only what they chose.

```
Planner  →  Builder  →  Checker  →  Deployer
```

**Done = all four gates green:**

| Gate | Green when | Who turns it green |
|---|---|---|
| 1 · Database fits | the data model is agreed and `npm run setup -- --check` (or the data-fit check for a new shape) shows nothing missing | Planner (agreed) → Deployer (checked live) |
| 2 · Worker deployed | `ntn workers deploy --no-git` succeeded and `ntn workers list` shows it | Deployer |
| 3 · Block built and checked | `npm run check`, `npm test`, `npm run build:block` pass and the learner clicked the test in the preview | Builder → Checker |
| 4 · On the learner's page | the block is on the page they named, access approved, and they confirmed one real action in Notion | Deployer + learner |

Show the board as one line whenever a gate changes, for example: `Database fits ✅ · Worker deployed ⬜ · Block built and checked ✅ · On your page ⬜`. Keep it in `I/HANDOFF.md` too.

If your app can run sub-agents, you may run the Checker as one with fresh context (give it the initiative path and `checker.md`). Otherwise play each role yourself and say which role you're in.

## 0 · Start or resume

1. If an initiative already has a `HANDOFF.md` from the normal guide, resume (see `START.md`) and jump to the role it names.
2. Otherwise send round 1 below. If the learner said *Build a social scheduler*, the route is already answered: leave out Q1. The initiative folder is created after question 1, named from the answer (`initiatives/YYYY-MM-short-name/` from `_template/`).

## 1 · Planner: the grill (in rounds)

Say once, at the start: "Talk to me like you'd explain it to a colleague. Long, messy answers are great. Answer everything in one go, or say *defaults*. Use dictation if your app has a microphone button (macOS: press Fn twice · Windows: Win+H)."

Ask in **rounds**: every question that can be answered now goes in **one** message, numbered, each with a concrete default, separated by `---`, in this shape:

> ❓ **Q2 · Who opens it, and when?** The person and the moment.
> ➡️ Default: you, first thing in the morning.

The learner can answer all of them in one long dictated reply, or say *defaults*. Skip what's already answered. Follow-ups for vague answers ("What would you see first?") go into the **next** round; at most one extra round in total.

**Round 1 (Q1–Q3):**
1. **What do you want to build?** Two routes: *your own idea* (one bounded workflow) or *the social scheduler* (`briefs/social-scheduler.md`). (Daylight was Room 1; it's not a route here.) Default: the social scheduler, or a small idea from their own week if they mention one. Own idea: check it's bounded: one person, one moment, one first action, data that fits in at most two or three small tables. Too big → help cut it to the smallest moment that proves it (in the next round).
2. **Who opens it, and when?** The person and the moment.
3. **What's the first thing they do?** One action.

**Then prototype.** Right after round 1, build the versions with `prototype.md` (its fixed order: wait line, versions, switcher, check, Ready; skip its "ask once" message unless the learner wants to choose; default *wildly different*, 3 versions).

**Round 2 (Q4–Q5), sent together with the Ready message, while they click:**
4. **What do you already keep in Notion for this?** Databases, rough names. In the same question, ask the data-fit permission question from `data-fit.md` step 3 (read-only look, or *skip* → new databases). This is the only time you ask it. Default: skip, new databases.
5. **How would a colleague know it worked, without your help?** Default: the success check from the brief.

Plus any follow-ups from round 1. When they pick a prototype, save the choice as `prototype.md` step 5 says.

Then write `I/README.md` (the brief, their words) and `I/decisions.md`. Show the brief in five lines; one confirmation.

## 2 · Planner: data fit

Follow `data-fit.md`. It reads the learner's existing databases (read-only), proposes the data model by function, and asks before anything is created. Gate 1 turns green when the learner agrees the model (green again, for real, when the Deployer's check passes).

## 3 · Planner: the plan

Write `I/PLAN.md` and show it. Under 15 lines:

- **Change:** one observable outcome ("In the local preview I can pick and change today's focus in my design").
- **Where:** `I/block/` from `starter/` (or `I/block-2/` if `block/` holds the demo). Which files change.
- **Data:** the mapping from `decisions.md`, UI action → record → property.
- **Checks:** type check, tests, build, the click test (written as three to six steps a stranger could follow).
- **Deploy:** "only with your page and your go."
- **Rollback:** delete the block folder; prototypes stay untouched.

Ask the learner to confirm. Their yes ("go ahead", "build it") is the yes for the whole Builder and Checker: local install, build, checks, preview. Don't ask again until the Deployer. If the conversation is long, suggest a fresh session now: "Everything is saved. Open a new session and say *Help me build my own custom block*; it picks up here."

## 4 · Builder

Follow `builder.md`. Gate 3 is half-done when its checks pass.

## 5 · Checker

Follow `checker.md`. Gate 3 is green when the checks pass **and** the learner clicked the test.

## 6 · Deployer

Follow `deployer.md`. It asks for exactly two things: the Notion page, and an explicit go. No go → stop here, gates 2 and 4 stay open, and `HANDOFF.md` says how to resume ("Say *Help me deploy my custom block*").

## 7 · Close

Show the final board. Name what they did, in order: grilling, prototyping, data fit, planning, building, checking, deploying. Offer: compare with the public example (`compare.md`), a design guide for the next block (`/design`, `$design`), or the next small change.

At every role boundary update `I/HANDOFF.md` (format: `handoff.md`).

## Scheduler route: the last message

In class, publishing stays simulated (`scheduler/publisher-sim.js`). Don't build any Buffer part in the session. End your final message with:

> Next, at home: real scheduling through Buffer. Make a free Buffer account and say *Help me connect Buffer to my scheduler.*, draft-only first. Never paste API keys into chat.

The contract a real publisher must follow is in `scheduler/README.md`.
