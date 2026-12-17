// Rescue checkpoint: a working, deliberately unstyled interface on the starter's data layer.
// Copy it ONLY on request, into your own build: initiatives/<name>/block/blocks/my-day/src/App.tsx (keep a copy of yours first).
// It proves the data round trip (pick, change, complete, undo, empty day). The design is still yours to make.
import { useDay } from "./useDay.ts"

export function App({ viewerName }: { viewerName: string | null }) {
  const day = useDay(viewerName)
  if (day.loading) return <p>Loading…</p>
  if (day.failure) return <p role="alert">{day.failure}</p>
  const f = day.focus
  return (
    <main>
      <h1>{day.greeting}</h1>
      <p>{day.dateLabel} · {day.time}</p>
      {day.notice && <p role="alert">{day.notice}</p>}
      <h2>Today's focus</h2>
      {f.kind === "open" && <p>{f.task.title}</p>}
      {f.kind === "done" && <p>{f.task.title} (done) — pick the next one below.</p>}
      {f.kind === "gone" && <p>{f.title} (no longer in today's list)</p>}
      {f.kind === "none" && <p>Nothing chosen yet.</p>}
      <h2>Today ({day.openCount} open)</h2>
      {day.todayTasks.length === 0 && <p>Nothing planned for today.</p>}
      <ul>
        {day.todayTasks.map((t) => (
          <li key={t.key}>
            {t.title}
            {t.overdueSince && " (overdue)"}
            {day.isFocus(t) && " ← focus"}{" "}
            {t.status !== "Done" && !day.isFocus(t) && <button onClick={() => day.chooseFocus(t)}>Make focus</button>}{" "}
            <button onClick={() => (t.status === "Done" ? day.reopen(t) : day.complete(t))}>{t.status === "Done" ? "Undo done" : "Mark done"}</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
