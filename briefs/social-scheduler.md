# Social scheduler · rough brief

*A bigger build: several screens, two databases, and a workflow that leaves Notion. Publishing is **simulated**: nothing is ever posted.*

## The moment

I collect post ideas all week in Notion. On Friday afternoon I want to turn the good ones into posts, place them on next week's calendar by dragging them, and send them to be published, without leaving Notion. I want to see at a glance what's planned, what's still an idea, and what went out.

## Who and when

One person (a founder, a marketer, a consultant). Friday, 30 minutes for the week's posts. Short check-ins during the week.

## Screens (at least three, switchable)

1. **Ideas:** the inbox of ideas, newest first. Turn one into a draft post with one click.
2. **Draft:** write and edit the post in a feed-style card (with a "…more" fold where the platform would cut it). Mark it ready.
3. **Calendar:** next week as columns or a grid. **Drag a ready post onto a slot** to schedule it; drag it to another slot to move it; drag it off to unschedule. Keyboard alternative: pick a post, then a slot.
4. **Sent** (optional): what went out, with its receipt.

## Must

- Ideas and posts stay editable in Notion as normal databases.
- Drag and drop works, and has a keyboard alternative.
- **Send** hands a scheduled post to a publisher and shows its answer. In class the publisher is a stand-in that replies with a receipt marked **Simulated** (and sometimes a failure, so the failure state is designed too).
- Empty states on every screen; long posts wrap; readable at narrow widths.

## Data, by function

| Function | One row is… | Key properties |
|---|---|---|
| **Ideas** | one idea | Title, Notes, Source link, Status (New · Used · Dropped), Created |
| **Posts** (the content calendar) | one post | Title, Text, Idea (relation to Ideas), Status (Draft · Ready · Scheduled · Sent · Failed), Slot (date and time), Channel (select), Receipt (text), Sent at |

Rules: moving a post changes only its **Slot**. Sending writes **Status** and, when the publisher answers, **Receipt** and **Sent at**. Turning an idea into a post creates a Posts row and sets the idea to **Used**. The data fit (`guide/data-fit.md`) checks first whether the learner already has a content calendar or ideas database to reuse.

## Visible success check

A partner can turn an idea into a post, drag it onto Thursday 9:00, move it to Friday 10:00, send it, and see the simulated receipt, without coaching.

## Not in scope

Real posting, real accounts, images and video, analytics, several people approving.

## Optional, after class: a real publisher

In class, publishing stays simulated; the agent doesn't build any Buffer part in the session. At the end, its final message says: "Next, at home: real scheduling through Buffer. Make a free Buffer account and say *Help me connect Buffer to my scheduler.*, draft-only first. Never paste API keys into chat." The contract a real publisher must follow is in `scheduler/README.md`. Never put API keys in this kit or in chat.

## Sample data and helpers

`scheduler/sample-data.js` (fictional ideas and posts for HTML prototypes) and `scheduler/publisher-sim.js` (the simulated publisher). Copy both next to your prototype in `initiatives/<name>/prototypes/`.
