import { Worker } from "@notionhq/workers"
import { FOCUS_DATA_SOURCE, TASKS_DATA_SOURCE } from "./manifest.js"

const worker = new Worker()
export default worker

// The learner's block. The key "my-day" is what setup binds; rename name/description freely.
worker.customBlock("my-day", {
  path: "./blocks/my-day",
  command: "npx vite build",
  output: "dist",
  name: "My Day",
  description: "My own start page for the day: today's tasks and the one I focus on. Best as a custom page.",
  icon: { type: "emoji", emoji: "🌅" },
  slashCommand: "my-day",
  version: 1,
  dataSources: { tasks: TASKS_DATA_SOURCE, focus: FOCUS_DATA_SOURCE },
  pages: {},
  grants: [
    { action: "page.read", resource: "data_source:tasks" },
    { action: "page.update", resource: "data_source:tasks" },
    { action: "page.read", resource: "data_source:focus" },
    { action: "page.insert", resource: "data_source:focus" },
    { action: "page.update", resource: "data_source:focus" },
    // The greeting may use the viewer's first name.
    { action: "user.read", resource: "current_user" },
  ],
})
