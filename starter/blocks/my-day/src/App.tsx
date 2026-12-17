// Blank rendering surface. Replace this file with your own design.
// The data is ready: see useDay.ts for everything you can show and do. Styles go in styles.css.
import { useDay } from "./useDay.ts"

export function App({ viewerName }: { viewerName: string | null }) {
  const day = useDay(viewerName)
  if (day.loading) return <p>Loading…</p>
  if (day.failure) return <p>{day.failure}</p>
  return (
    <main>
      <p>Starter is running. {day.openCount} open tasks today. Focus: {day.focus.kind}.</p>
      <p>Your design goes here. Open src/useDay.ts to see what you can use.</p>
    </main>
  )
}
