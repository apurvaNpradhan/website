export type ProjectScreen = {
  src: string
  alt: string
  title: string
  text: string
  /** Intrinsic size of the file at `src`. */
  width: number
  height: number
}

export type Project = {
  slug: string
  name: string
  /** e.g. "Android · Beta" */
  type: string
  /** ISO date (YYYY-MM-DD). */
  addedOn: string
  url: string
  /** Short card description, also used as the meta description. */
  tagline: string
  paragraphs: string[]
  screens: ProjectScreen[]
  credit: string
  ogImage: string
}

export const projects: Project[] = [
  {
    slug: "sigil",
    name: "Sigil",
    type: "Android · Beta",
    addedOn: "2026-11-28",
    url: "https://sigil.lostsignal.cloud",
    tagline: "A personal strength log, for people who overthink.",
    paragraphs: [
      "I kept forgetting what I lifted last week. How many reps, how much weight, whether I should add more this time. So I'd stand between sets doing math instead of lifting.",
      "Sigil does that part. You set the program once, then you just follow it. The next workout is waiting, every exercise has a target, and when you hit it the weight goes up. You see yourself getting stronger without having to think about it.",
    ],
    screens: [
      {
        src: "/projects/sigil/01-home.webp",
        alt: "Sigil home screen showing the next workout",
        title: "Next workout, waiting",
        text: "Today's plan is there. Nothing to decide.",
        width: 720,
        height: 1601,
      },
      {
        src: "/projects/sigil/07-live-session-rest-timer.webp",
        alt: "Sigil live session with last week's numbers beside this week's and a rest timer",
        title: "Last week beside this week",
        text: "Old numbers next to every set. Tick one and rest starts.",
        width: 720,
        height: 1601,
      },
      {
        src: "/projects/sigil/05-plan-your-weeks.webp",
        alt: "Sigil plan screen laying out build, push and deload weeks",
        title: "Plan the weeks once",
        text: "Build, push, deload. Then forget it.",
        width: 720,
        height: 1601,
      },
      {
        src: "/projects/sigil/10-exercise-detail.webp",
        alt: "Sigil exercise detail with a progress chart and personal records",
        title: "Watch the line go up",
        text: "A chart and records for every lift.",
        width: 720,
        height: 1601,
      },
    ],
    credit: "Built by me, working with coding agents.",
    ogImage: "/projects/sigil/og.png",
  },
]

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function formatAddedOn(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  })
}
