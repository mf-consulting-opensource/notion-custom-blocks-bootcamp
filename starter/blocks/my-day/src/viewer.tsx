// The viewer's name for the greeting. In the local preview there may be no signed-in viewer: then name is null.
import { useUserName, useViewer } from "@notionhq/custom-blocks/react"
import type { NotionUser } from "@notionhq/custom-blocks/users"
import type { ReactNode } from "react"

export function WithViewerName({ children }: { children: (name: string | null) => ReactNode }) {
  const viewer = useViewer()
  return viewer.status === "success" && viewer.type === "user" ? <Named user={viewer.user}>{children}</Named> : <>{children(null)}</>
}

function Named({ user, children }: { user: NotionUser; children: (name: string | null) => ReactNode }) {
  const name = useUserName(user)
  return <>{children(name.status === "success" ? name.name : null)}</>
}
