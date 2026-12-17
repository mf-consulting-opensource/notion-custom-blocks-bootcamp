# Data fit · what you already have, then what the block needs (Planner, for the agent)

Goal: an agreed data model **by function**, mapped to databases the learner already has where that's safe, and nothing created without asking. Databases creep: every block that brings its own copy of "Tasks" makes the workspace worse. So look first, reuse deliberately, create only what's missing.

## 1 · Ask before revealing

"In your design, what must still be there tomorrow, or after a reload? What can just live on screen?" Let the learner list things (focus, done ticks, a post's slot…). Sort them: **stored in Notion** vs **on screen only**.

## 2 · Name the functions (not the databases)

Write the model as functions, in plain words, before any names or properties. For example:

| Function | One row is… | The block reads | The block writes |
|---|---|---|---|
| Things to do | one task | title, status, day | status, completed at |
| Today's choice | one day | which task | which task, when |

Daylight's functions are fixed by the starter: **Tasks** (things to do) and **Focus** (one row per day, a one-way relation to one task; choosing again the same day updates the same row; Tasks gets no new property). The social scheduler's are in `briefs/social-scheduler.md`. For an own idea, derive them from the brief: usually one or two functions, at most three.

## 3 · Look at what exists (read-only)

Ask this **once**, during the grill (question 4 in `build.md`), never again after the plan: "May I look at your Notion databases, read-only, to see what you already have? I'll only read names and properties, no content. Or say *skip* and we'll create new ones when we deploy." Default when they say no, skip, or don't answer: **create new**. On yes:

- If your app has a Notion connector (MCP) with search, use it to search for databases, then fetch each candidate's properties. Read nothing else.
- Otherwise use the learner's own `ntn` login (from the setup check; never ask for tokens):
  - `ntn whoami` (logged in? if not, the learner runs `ntn login` themselves in Terminal; or say *skip* and create new)
  - `ntn api v1/search -d '{"filter":{"property":"object","value":"data_source"},"page_size":50}'` lists data sources; show only titles.
  - For a candidate: `ntn api v1/data_sources/<id>` shows its properties.
- Never query rows, never write, never save IDs or names into files other than the initiative's `decisions.md` (titles only, no IDs).

No access, no login, or the learner says no → skip to step 4 with "create new".

## 4 · Propose, per function

For each function, one line and a recommendation:

- **Reuse** `<their database>`: which properties map, which are missing (setup only **adds** missing properties; it never renames, retypes or deletes), and the side effects ("completing here writes Status and Completed at in your real Tasks database; views and automations may react").
- **Create new** on a page they choose, at deploy time.
- **Test on a copy first** when reusing anything that others use.

Never assume a matching name means the same thing. Ask: "Is *Status* in your database the same idea as Done / Not started here?"

Then ask one question: "Reuse, create new, or test on a copy?" Nothing is created now; the Deployer does it after the go.

## 5 · Trace one click together

"You pick *Review the Fernhill homepage*. Which row changes, in which database? You change your mind: new row or same row? Tomorrow?" One or two sentences each.

## 6 · Save

In `I/decisions.md`, **Data mapping** table: UI action → record → property → survives reload? Plus the choice per function (reuse `<title>` / create new / copy first) and three edge cases to test (empty, changing the choice, a second visit the same day).

Gate 1 · **Database fits** turns green (agreed). The Deployer re-checks it live with `npm run setup -- --check` before writing anything.

Own data shape (not Tasks/Focus)? Say plainly: the Daylight schema is the one the starter guarantees; a new shape means the Builder writes a new data layer (`builder.md`), which takes longer. Offer to keep today's build on the Daylight schema and note the new shape as the next change.
