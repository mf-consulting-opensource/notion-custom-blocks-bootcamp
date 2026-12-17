# Use your own Notion databases (after class)

Your block works on the **Tasks** and **Focus** databases setup creates. To point it at databases you already use, go slowly: read first, test on a copy, change only with your approval.

Paste this to your agent, from your build folder:

> Compare my working example with the Notion databases I explicitly select. Start read-only. Map each required property in src/manifest.ts — name, type, status options, relation — to a candidate in my database, or mark it missing. Flag side effects (for example: completing a task here writes Status and Completed at in my real Tasks database; other automations or views may react). Explain what can stay native. Recommend the smallest reversible change. Show me how to test on a duplicate of my database with invented records and how to undo it. Stop for my approval before making any change. Never assume a matching name means the same thing.

What to know:

- `src/manifest.ts` is the one place to rename properties: change the `name`, never the key.
- `npm run setup -- --check` (with `TASKS_DATA_SOURCE_ID=<id>`) reports what's missing **without changing anything**.
- Setup only **adds** missing properties; it never renames, retypes or deletes. A wrong type stops it with a message.
- Status names `Done` and `Not started` are written by the block. If your Status uses other names, change them in Notion or in `blocks/my-day/src/task.ts`.
- The Focus relation is one-way: your Tasks database gets no new property.
- Test on a duplicate first. Point the block at the real database only when the copy behaves.
