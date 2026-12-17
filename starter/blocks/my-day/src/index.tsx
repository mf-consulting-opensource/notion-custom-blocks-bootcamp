import { NotionCustomBlock } from "@notionhq/custom-blocks/react"
import { createRoot } from "react-dom/client"
import { App } from "./App.tsx"
import { WithViewerName } from "./viewer.tsx"
import "./styles.css"

createRoot(document.getElementById("root")!).render(
  <NotionCustomBlock>
    <WithViewerName>{(name) => <App viewerName={name} />}</WithViewerName>
  </NotionCustomBlock>,
)
