# Beyond Notion · the social scheduler challenge

Daylight lives entirely inside Notion. The **social scheduler** goes further: an idea in Notion becomes a LinkedIn-style post, gets a time slot, and is handed to a publishing service *outside* Notion, which answers with a receipt. Same loop, bigger ambition: what could you direct an agent to build if the workflow doesn't stop at the edge of Notion?

Public example, pinned: [blocks/social-scheduler](https://github.com/mf-consulting-opensource/notion-custom-blocks/tree/8a49cb89e61ef28fe3f4a61417926b74ba203b54/blocks/social-scheduler) · screenshot: [social-scheduler.png](https://github.com/mf-consulting-opensource/notion-custom-blocks/blob/8a49cb89e61ef28fe3f4a61417926b74ba203b54/docs/screenshots/social-scheduler.png)

**Publishing is simulated.** A stand-in inside the block answers every send with a receipt marked "Simulated". Nothing leaves Notion, no account is needed, nothing is posted. Never connect a real social account for this exercise.

## The flow, in four records

| Moment | What you see | What changes in Notion (Posts row) | Who writes it |
|---|---|---|---|
| Idea | a signal in the inbox | Signals row → `In Use` | the block |
| Draft | post in a feed-style card, "…more" fold marked | `LinkedIn Status` = Draft | the block |
| Send to a slot | the week's queue | `Send Status` = Sending, a `Send Request` token | the block |
| Receipt | "Simulated · scheduled" | `Send Status` = Scheduled, `Receipt ID` SIM-…, `Scheduled For` | **the publisher** (outside Notion, simulated here) |

## Pair challenge (10–15 min)

*A colleague asks: "Can you move my queued Thursday post to Friday morning?"*

1. **Predict** (2 min, no agent): which part of the interface do they use? Which record changes? What must the outside service confirm before the post really moved? What should the screen show if the service says no?
2. **Redesign one moment** (8 min): with your agent, sketch or prototype just the "move a queued post" interaction as a no-install HTML file in `my-project/scheduler/` with three fictional posts. Show the simulated confirmation and a failure state visibly.
   > Prompt for your agent: "Read scheduler/README.md. Prototype only the 'move a queued post' moment as one HTML file in my-project/scheduler/ with three fictional posts, a visible 'Simulated' receipt and a failure state. No installs, no network, no real accounts."
3. **Share** (2 min): what crossed the Notion boundary, and what had to come back?

## Optional, after class: a real publisher

The example's AGENTS.md ("Publishing for real") describes the contract a real publisher Worker must follow. A free Buffer account with **draft-only** posting is a plausible extension; it is not tested here and not needed for anything in class. Never put API keys in this repository.

## Run the example locally (optional, instructor or fast pairs)

```bash
git clone https://github.com/mf-consulting-opensource/notion-custom-blocks.git
cd notion-custom-blocks && git checkout 8a49cb89e61ef28fe3f4a61417926b74ba203b54
cd blocks/social-scheduler && npm ci && npm run preview
```
Clone it **outside** this workshop folder.
