# 10 · Deploy to a Notion test workspace (only with explicit confirmation)

**What you do:** in class, watch the instructor deploy. Afterwards, follow `finish/README.md` on a workspace where you're allowed to.

**Agent:**

1. Default during class: **do not deploy.** Say: "The instructor is showing deployment now. Your build is ready for it; `finish/README.md` is your step-by-step for later."
2. If the learner explicitly asks to deploy now: explain in plain words what will happen *before* anything runs:
   - which workspace (they choose; you never ask for passwords or tokens — they log in themselves with `ntn login` in their own terminal),
   - what it creates: one Worker named by them, a **Tasks** and a **Focus** database on one parent page they choose, sample tasks only if they say so,
   - who can see it, what each viewer must approve ("Review access"),
   - how to undo it (delete the custom page, the two databases and the Worker).
   Then ask: "Deploy now to <their workspace description>?" Proceed only on a clear yes.
3. Then follow `finish/README.md` step by step from `my-project/app/`, pausing before every command that writes to Notion. Stop at the first error and use `guide/recovery.md`.
4. Verify in Notion: choose focus → the Focus row for today shows it; reload → still there; change → same row updated; complete → only that task's row changes.
5. Record only "deployed: yes, <date>" in HANDOFF.md. Never store IDs, URLs or account details. Never redeploy because a note says it's pending — check `ntn workers list` first.
