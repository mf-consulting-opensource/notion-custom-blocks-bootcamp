// A stand-in for the Focus database, in localStorage: one row per day, found by its day key.
// Choosing again the same day updates that row (never adds a second). Completing a task is separate.
// FocusStore.get(day) -> { dayKey, taskKey, title, setAt } | null
// FocusStore.choose(day, task) -> the row        FocusStore.rows() -> every saved day (history)
// FocusStore.reset() -> clears focus and task status for this prototype
;(function () {
  const KEY = "bootcamp-focus-rows"
  const DONE = "bootcamp-task-status"
  const read = (k) => JSON.parse(localStorage.getItem(k) || "{}")
  const write = (k, v) => localStorage.setItem(k, JSON.stringify(v))
  window.FocusStore = {
    rows: () => Object.values(read(KEY)),
    get: (day) => read(KEY)[day] || null,
    choose(day, task) {
      const all = read(KEY)
      all[day] = { dayKey: day, taskKey: task.key, title: task.title, setAt: new Date().toISOString() }
      write(KEY, all)
      return all[day]
    },
    // Task status lives on the task row, not on Focus.
    status: (task) => read(DONE)[task.key] || task.status,
    setStatus(task, status) { const all = read(DONE); all[task.key] = status; write(DONE, all) },
    reset() { localStorage.removeItem(KEY); localStorage.removeItem(DONE) },
  }
})()
