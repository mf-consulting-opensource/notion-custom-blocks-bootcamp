// The time zone the page lives in (an IANA name): the clock, the greeting, what counts as "today",
// and the times written to Notion. Everyone who opens the page sees this zone, wherever they are.
// Change it, then rebuild (and redeploy, once deployed).
export const ZONE = "Europe/Berlin"

/**
 * The first name the greeting uses. null: the viewer's own Notion name (the local preview's sample viewer is "Ada").
 * Set it for a page only you use, e.g. "Sam".
 */
export const NAME: string | null = null
