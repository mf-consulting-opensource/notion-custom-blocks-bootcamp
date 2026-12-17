# Normal guide · build your own custom block (for the agent)

Room 3, and at home. You are the **coordinator**. You run four roles in order and keep a board of four gates. The learner talks; you ask one question at a time, show clickable prototypes while you ask, and build only what they chose.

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
2. Otherwise ask the first question below. The initiative folder is created after question 1, named from the answer (`initiatives/YYYY-MM-short-name/` from `_template/`).

## 1 · Planner: the grill (one question at a time)

Say once, at the start: "Talk to me like you'd explain it to a colleague. Long, messy answers are great. Use dictation if your app has a microphone button (macOS: press Fn twice · Windows: Win+H)."

Ask **one question per message**, each with a concrete default. Skip what's already answered. Push gently on vague answers ("What would you see first?"), at most twice per question.

1. **What do you want to build?** Three routes: *your own idea* (one bounded workflow), *Daylight* (`briefs/daylight.md`), or *the social scheduler* (`briefs/social-scheduler.md`). Own idea: check it's bounded: one person, one moment, one first action, data that fits in at most two or three small tables. Too big → help cut it to the smallest moment that proves it.
2. **Who opens it, and when?** The person and the moment.
3. **What's the first thing they do?** One action.
4. **What do you already keep in Notion for this?** Databases, rough names. In the same message, ask the data-fit permission question from `data-fit.md` step 3 (read-only look, or *skip* → new databases). This is the only time you ask it.
5. **How would a colleague know it worked, without your help?**

**Prototype inside the grill.** After question 3, build two or three quick versions with `prototype.md` (skip its "ask once" question unless the learner wants to choose; default *wildly different*, 3 versions). Keep asking questions 4–5 while they click. When they pick, save the choice as `prototype.md` step 5 says.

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
