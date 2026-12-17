// Everything the page needs, in one hook. The data layer is done and tested: build the interface on top of it.
//
//   const day = useDay(viewerName)
//   day.greeting          "Good morning, Ada" (NAME in config.ts, else the viewer's first name)
//   day.dateLabel         "Thursday 17 December"
//   day.time              "09:41" (updates every minute)
//   day.todayTasks        open tasks for today or earlier (overdue first), then what was finished today
//   day.openCount         how many of todayTasks are still open
//   day.week              open tasks for the next six days, grouped: [{ day, label, tasks }]
//   day.focus             { kind: "none", suggestions } | { kind: "open", task } | { kind: "done", task, next } | { kind: "gone", title }
//   day.isFocus(task)     true for today's focus task
//   day.chooseFocus(task) writes today's Focus row (one row per day; choosing again updates the same row)
//   day.complete(task)    marks a task Done (separate from focus: choosing focus never completes anything)
//   day.reopen(task)      sets a Done task back to Not started
//   day.openRow(task)     opens the task's Notion row in a side peek (in Notion; a no-op note in the local preview)
//   day.loading / day.failure / day.notice   states to show: first load, a read error, the last save problem
//
// A Task has: key, title, area, note ("Next step"), day, status ("Not started" | "In progress" | "Done"),
// plus overdueSince on todayTasks. See task.ts.
import { openPage } from "@notionhq/custom-blocks/navigation"
import { NotionPage } from "@notionhq/custom-blocks/pages"
import { useCallback, useEffect, useState } from "react"
import { NAME } from "./config.ts"
import { berlinTime } from "./dates.ts"
import { greeting, longDate, plan, todayIn } from "./day.ts"
import { focusView } from "./focus.ts"
import { useFocus } from "./focusStore.ts"
import { changes, type Task } from "./task.ts"
import { useTasks } from "./tasks.ts"

/** Re-renders on every minute change, aligned to the wall clock. */
function useNow(): Date {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>
    const tick = () => {
      setNow(new Date())
      t = setTimeout(tick, 60000 - (Date.now() % 60000) + 50)
    }
    t = setTimeout(tick, 60000 - (Date.now() % 60000) + 50)
    return () => clearTimeout(t)
  }, [])
  return now
}

const sameId = (a: string, b: string) => a.replace(/-/g, "") === b.replace(/-/g, "")

export function useDay(viewerName: string | null) {
  const now = useNow()
  const today = todayIn(now)
  const { tasks, save, pageOf, loading, failure } = useTasks(today)
  const { focus: stored, choose, error: focusError } = useFocus(today)
  const [notice, setNotice] = useState<string | null>(null)
  const p = plan(tasks, today)
  const focus = focusView(stored, p.today)

  useEffect(() => {
    if (focusError) setNotice(`Focus not saved. ${focusError}`)
  }, [focusError])

  const complete = useCallback(async (t: Task) => {
    const r = await save(t, changes.complete(t, Date.now()))
    setNotice(r.ok ? null : r.message)
  }, [save])
  const reopen = useCallback(async (t: Task) => {
    const r = await save(t, changes.reopen(t))
    setNotice(r.ok ? null : r.message)
  }, [save])
  const openRow = useCallback(async (t: Task) => {
    const page = pageOf(t.key) ?? NotionPage.fromId(t.key)
    const r = await openPage(page, { mode: "side_peek" })
    if (r.status === "error") setNotice(`Couldn’t open the row: ${r.error.message}`)
  }, [pageOf])
  const focusKey = focus.kind === "open" || focus.kind === "done" ? focus.task.key : null

  return {
    now,
    today,
    time: berlinTime(now),
    greeting: greeting(now, NAME ?? viewerName),
    dateLabel: longDate(now),
    todayTasks: p.today,
    openCount: p.open,
    week: p.week,
    focus,
    isFocus: (t: Task) => focusKey !== null && sameId(t.key, focusKey),
    chooseFocus: (t: Task) => {
      setNotice(null)
      choose(t)
    },
    complete,
    reopen,
    openRow,
    loading,
    failure,
    notice,
  }
}

export type Day = ReturnType<typeof useDay>
export type { Task } from "./task.ts"
export type { TodayItem, WeekGroup } from "./day.ts"
export type { FocusView } from "./focus.ts"
