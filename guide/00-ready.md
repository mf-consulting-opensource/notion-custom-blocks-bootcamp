# 0 · Ready?

**What you do:** confirm your computer can show a local preview. If not, you can still do everything up to step 6 with no-install HTML.

**Agent:**

1. If the repository has a setup check (`/setup-check`, `$setup-check`, or `START-HERE.md`), and the learner has not run it today, suggest it and stop here until it reports back. Do not repeat it if they already did.
2. Otherwise check only: `node -v` (need 22.23.4 or newer; 24 recommended) and `npm -v` (10.9.9 or newer). Report each as ready / missing / too old / unknown. Never install anything without asking, and never globally.
3. Notion account, plan and workspace permissions are **not** needed until step 10. Don't check them here; unknown stays unknown.
4. Outcome:
   - Node ready → Worker path available. Continue with step 1.
   - Node missing → tell the learner plainly: "We'll design and prototype in plain HTML now; the build step needs Node, which you can install later from nodejs.org (Node 24 with npm)." Continue with step 1. Record it in HANDOFF.md.
