// Fictional sample tasks for no-install HTML prototypes. Same shape as a row in the Tasks database
// the Worker uses (title, area, note = "Next step", status, day). Days are filled in relative to today.
// The first three are the "same three tasks" every prototype must show.
;(function () {
  const today = new Date()
  const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
  const plus = (n) => { const d = new Date(today); d.setDate(d.getDate() + n); return iso(d) }
  const t = (id, title, area, note, inDays, status = "Not started") => ({ key: id, title, area, note, day: plus(inDays), status })
  window.SAMPLE = {
    today: iso(today),
    three: [
      t("t1", "Write the opening of my talk", "Writing", "One story, one question, then stop.", 0),
      t("t2", "Review the Fernhill homepage", "Design", "Check the first screen on a phone.", 0),
      t("t3", "Book the train to Leipzig", "Errands", "Morning departure, window seat.", 0),
    ],
    more: [
      t("t4", "Reply to the Fernhill team", "Admin", "Confirm Tuesday and attach the floor plan.", 0, "Done"),
      t("t5", "Send Priya the revised budget", "Admin", "Update the print costs first.", -1),
      t("t6", "Draft the Fernhill launch deck", "Design", "Ten slides, one idea each.", 1),
      t("t7", "Call Jonas about the podcast", "Writing", "Agree the three questions.", 2),
    ],
  }
  // Everything for today or earlier, plus later days. Use SAMPLE.three only, or ?empty in the URL for an empty day.
  const empty = new URLSearchParams(location.search).has("empty")
  window.SAMPLE.tasks = empty ? [] : [...window.SAMPLE.three, ...window.SAMPLE.more]
})()
