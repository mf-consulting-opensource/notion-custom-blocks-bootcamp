// The landscape(s) this block ships with. Copy the WebP file(s) you chose from assets/landscapes/
// into blocks/my-day/scene/ — only what is in that folder is bundled and deployed.
const files = import.meta.glob("../scene/*.webp", { eager: true, query: "?url", import: "default" }) as Record<string, string>

/** Bundled pictures by file name without extension, e.g. SCENES["alpine-lake-1280"]. */
export const SCENES: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split("/").pop()!.replace(/\.webp$/, ""), url]),
)

/** The picture to show: the one named, else the first bundled one, else null (show a gradient instead). */
export function sceneUrl(name?: string): string | null {
  if (name && SCENES[name]) return SCENES[name]
  return Object.values(SCENES)[0] ?? null
}
