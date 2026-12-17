// Fictional ideas and posts for no-install scheduler prototypes. Dates are relative to today.
// Add ?empty to the URL for empty lists.
;(function () {
  const today = new Date()
  const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
  const day = (n) => { const d = new Date(today); d.setDate(d.getDate() + n); return iso(d) }
  // Next Monday..Friday, three slots a day.
  const monday = (() => { const d = new Date(today); const k = (8 - d.getDay()) % 7 || 7; d.setDate(d.getDate() + k); return d })()
  const week = [0, 1, 2, 3, 4].map((i) => { const d = new Date(monday); d.setDate(d.getDate() + i); return iso(d) })
  const slots = week.flatMap((date) => ["09:00", "12:30", "17:00"].map((time) => `${date}T${time}`))
  const ideas = [
    { id: "i1", title: "Three things I learned building a Notion block", notes: "Prototype first, data second, polish last.", status: "New", created: day(-1) },
    { id: "i2", title: "Why I stopped using a giant task list", notes: "One focus a day; the rest can wait.", status: "New", created: day(-2) },
    { id: "i3", title: "Behind the scenes: the Fernhill launch", notes: "Photo of the floor plan, two lessons.", status: "New", created: day(-3) },
    { id: "i4", title: "A question for founders: Friday rituals?", notes: "Ask, don't tell.", status: "Used", created: day(-6) },
    { id: "i5", title: "Book recommendation for the holidays", notes: "Short; link in the first comment.", status: "Dropped", created: day(-9) },
  ]
  const posts = [
    { id: "p1", title: "Friday rituals", text: "What's your Friday ritual? Mine: 30 minutes, three posts, one calendar. Then the laptop closes. Tell me yours, I'm collecting the best ones for next week.", idea: "i4", status: "Scheduled", slot: slots[3], channel: "LinkedIn", receipt: "", sentAt: "" },
    { id: "p2", title: "Prototype before you build", text: "Before you build anything, make three versions you can click. It costs ten minutes and saves a week.", idea: "", status: "Ready", slot: "", channel: "LinkedIn", receipt: "", sentAt: "" },
    { id: "p3", title: "Draft: the long version", text: "This one is long on purpose, so the feed cuts it after a few lines and you can see where the fold lands. ".repeat(4), idea: "", status: "Draft", slot: "", channel: "LinkedIn", receipt: "", sentAt: "" },
    { id: "p4", title: "Last week's launch", text: "We launched. Here's what surprised us.", idea: "", status: "Sent", slot: `${day(-3)}T09:00`, channel: "LinkedIn", receipt: "SIM-20431", sentAt: `${day(-3)}T09:00` },
  ]
  const empty = new URLSearchParams(location.search).has("empty")
  window.SCHEDULER = { today: iso(today), week, slots, ideas: empty ? [] : ideas, posts: empty ? [] : posts }
})()
