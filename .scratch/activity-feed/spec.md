# Spec: Activity feed

Status: ready-for-agent

## Problem Statement

My portfolio only shows static content: who I am and a list of projects. It doesn't show what I'm actually doing day to day. I train, I build several projects in parallel, I publish content on LinkedIn, Instagram and elsewhere, and I listen to a lot of music. None of that shows up on the site, so visitors get no sense of momentum or personality.

I'm building my own fitness app and my own content management app. Neither exists yet, but they will in a few days. I want the portfolio ready to receive their data the moment they ship, without changing the portfolio again. I don't want to hand-write updates, because I'll stop doing it. And I don't want anything private, like body metrics or private source code, to leak onto a public page.

## Solution

Add an Activity section to the portfolio. It's a public timeline, grouped by day, that combines everything I do:

- **Fitness**: workouts I finish in my fitness app.
- **Building**: a nightly AI-written summary of what I shipped in each project, based on GitHub commits from repos I've approved.
- **Content**: posts I publish through my content management app, linking to the live post.
- **Music**: a "Now playing / last played" widget from Last.fm, plus one daily listening digest in the timeline.

Every source except Last.fm pushes events to one signed ingest endpoint on the site. The events are stored in Postgres in one standard shape, and the page refreshes within seconds of a new event. The homepage shows a "latest 3" teaser and the Now playing widget, and links to the full Activity page.

The integration contract (event schemas, signing rules and a sender helper) lives in this repo, so the fitness and content apps can build against it. Realistic fixture events let the whole feature be built and demoed before either app exists.

## User Stories

### Visitor

1. As a visitor, I want an Activity page, so that I can see what the site owner has been doing recently.
2. As a visitor, I want activity grouped by day with the newest first, so that I can scan recent momentum quickly.
3. As a visitor, I want each day labelled in a human way ("Today", "Yesterday", then dates), so that the timeline reads naturally.
4. As a visitor, I want to filter the timeline by Fitness, Building, Content or Music, so that I can focus on what interests me.
5. As a visitor, I want the selected filter reflected in the URL, so that I can share a filtered view.
6. As a visitor, I want older activity to load as I page back, so that the page stays fast but history stays reachable.
7. As a visitor, I want a workout entry to show the workout type, duration and exercise count in one line, so that I get the gist at a glance.
8. As a visitor, I want to expand a workout to see the exercises performed, so that I can see the detail if I'm curious.
9. As a visitor, I want a project entry to show a short plain-English summary of what was shipped that day, so that I understand progress without reading commits.
10. As a visitor, I want to expand a public project's summary to see the underlying commits linked to GitHub, so that I can verify the work.
11. As a visitor, I want a private project's summary shown without commit links, so that I still see progress without the code being exposed.
12. As a visitor, I want a content entry to show the platform, title or excerpt and a thumbnail, linking to the live post, so that I can go read or watch it.
13. As a visitor, I want a daily listening digest showing top artists and track count, so that I get a sense of the owner's taste.
14. As a visitor, I want a "Now playing" widget that shows the current track, or the last played one with how long ago, so that the site feels alive.
15. As a visitor, I want the homepage to show the latest three activities and a link to the full page, so that I discover the feature without leaving the landing page.
16. As a visitor, I want a meaningful empty state when a source has no activity yet, so that the page never looks broken.
17. As a visitor, I want the Activity page to match the site's existing look, including light and dark themes, so that it feels native.
18. As a visitor on a phone, I want the timeline to read well at narrow widths, so that I can browse on mobile.
19. As a visitor using a screen reader, I want the timeline to be semantic (headings per day, lists of entries, labelled expand controls), so that it's navigable.
20. As a visitor, I want times shown consistently in the owner's timezone, so that "Tuesday" means the same day for everyone.

### Owner: fitness app integration

21. As the owner, I want my fitness app to send a `workout.completed` event when I save a session, so that workouts appear on my portfolio automatically.
22. As the owner, I want one event per finished session rather than per exercise or set, so that the timeline stays readable.
23. As the owner, I want the event schema to have no fields for body weight, heart rate or location, so that the contract itself prevents me leaking private data.
24. As the owner, I want my fitness app to sign requests with its own secret, so that a leak elsewhere can't fake workouts.
25. As the owner, I want resending the same workout to be harmless, so that retries never create duplicates.
26. As the owner, I want to retract a workout by sending `event.retracted`, so that I can hide a mistaken entry from the source app.

### Owner: content app integration

27. As the owner, I want my content app to send `content.published` when a post goes live, with the platform, title or excerpt, thumbnail and live URL, so that my feed reflects what I publish.
28. As the owner, I want the content app to sign with its own secret, so that sources are isolated.
29. As the owner, I want deleting a post in my content app to send a retraction, so that dead links disappear from the feed.
30. As the owner, I want platform to be an open-ended value with known values (LinkedIn, Instagram, X, YouTube, blog) given nice labels and icons, so that a new platform doesn't break ingest.

### Owner: project progress

31. As the owner, I want to install a GitHub App on only the repos I choose, so that installing it is the approved list.
32. As the owner, I want push events from approved repos to be stored as raw commits automatically, so that I never write progress updates by hand.
33. As the owner, I want a nightly job to summarize each project's commits for the day with an LLM, so that visitors see readable progress instead of commit noise.
34. As the owner, I want days with no commits to produce no project entry, so that the feed doesn't fill with empty updates.
35. As the owner, I want private repos to show only the summary, never commit messages or links, so that private work stays private.
36. As the owner, I want the summarizer to be told not to reveal secrets, file paths or internal names from private repos, so that summaries are safe to publish.
37. As the owner, I want rerunning the nightly job for a day to replace rather than duplicate that day's summary, so that retries and manual reruns are safe.
38. As the owner, I want each project shown under a friendly display name rather than the raw repo slug, so that the feed reads well.

### Owner: music

39. As the owner, I want my Last.fm scrobbles (from Spotify or any other player) to drive the Now playing widget, so that I'm not locked into one streaming service.
    - The track name in the widget links to a Spotify search for that track (Last.fm does not return Spotify URLs), using `https://open.spotify.com/search/<artist track>`, so a visitor can open it in one click.
40. As the owner, I want the Now playing data cached for about 30 seconds, so that Last.fm isn't hit on every page view.
41. As the owner, I want the nightly job to write one `music.digest` event per day, so that listening shows in the timeline without flooding it.
42. As the owner, I want no digest on days I listened to nothing, so that empty entries don't appear.
43. As the owner, I want the widget to hide itself gracefully if Last.fm is down, so that a third-party outage never breaks my homepage.

### Owner: operations and developer experience

44. As the owner, I want all ingested events stored in one standard table, so that adding a future source means adding a schema, not a new pipeline.
45. As the owner, I want the page to update within seconds of an event arriving, without a redeploy, so that it feels live.
46. As the owner, I want requests older than five minutes rejected, so that captured requests can't be replayed.
47. As the owner, I want clear error responses (bad signature, stale timestamp, schema violation with field paths), so that I can debug my apps' integrations quickly.
48. As the owner, I want a command that sends any fixture event, correctly signed, to a local or deployed site, so that I can build and demo the feature before my apps exist.
49. As the owner, I want the event schemas published as JSON Schema, so that my other apps can validate against the contract whatever their stack.
50. As the owner, I want a small sender helper my other apps can copy or install, so that signing is implemented once and correctly.
51. As the owner, I want the database provisioned on Neon with schema migrations in the repo, so that the setup is reproducible.
52. As the owner, I want one nightly cron at 23:55 IST to do all the daily work, so that it fits Vercel's Hobby-plan limits.
53. As the owner, I want the cron endpoint protected by Vercel's cron secret, so that nobody else can trigger LLM spend.
54. As the owner, I want to fix or delete any event directly in the Neon console, with no admin UI, so that there's nothing extra to build or secure.

## Implementation Decisions

### Modules

- **Database workspace package (new)**: owns the Drizzle schema, the Neon connection and migrations. Provisioned with the Neon CLI. Exposes a database client factory, so tests can pass in an in-process Postgres instead.
- **Activity contract package (new)**: the single source of truth for the integration contract. It exports:
  - Zod schemas for every event kind
  - inferred TypeScript types
  - a generated JSON Schema artifact
  - signing and verification functions
  - a sender helper
  - fixture events
  - a CLI script that sends a fixture, signed, to a target URL

  It has no dependency on Next.js or the database, so it can be copied into or installed by the other apps.

- **Activity module (in the web app, deep module)**: hides storage, verification, idempotency, retraction and redaction behind two operations:
  - `ingest(request) → response`: verifies the source signature and timestamp, validates the payload against the contract, upserts by idempotency key, applies retractions, and refreshes the activity cache tag.
  - `listFeed({ before, sources, limit }) → { days: [{ date, items }], nextCursor }`: returns visible events grouped into IST days, with private-repo detail already redacted, ready to render.
- **Nightly job module (in the web app)**: `runNightly(date, { github, lastfm, summarizer, store })`. It collects the day's stored raw commits per project, asks the summarizer for a per-project summary, writes `project.summary` events, and pulls the day's Last.fm top artists and track count to write a `music.digest` event. External clients are passed in as adapters. A cron route handler wires up the real adapters and checks Vercel's cron secret.
- **Last.fm adapter**: provides `nowPlaying()` (used by the widget, about 30-second cache) and `dailyListening(date)` (used by the nightly job).
- **GitHub App ingest**: a route that verifies `X-Hub-Signature-256` using the App's webhook secret, accepts `push` events, and stores each commit as an internal `commit.pushed` event. Commits are raw material and never shown directly. Repo visibility (public or private) is taken from the payload, and the display name comes from a small config map.
- **UI**:
  - an Activity route: server-rendered, cached under one activity tag, with filters as a search param and pagination by cursor
  - a homepage teaser showing the latest 3 events
  - the Now playing widget
  - per-kind entry components with expand toggles, built from the existing UI package and theme

### Event contract

- Standard stored shape: `id`, `source` (fitness | github | content | lastfm | system), `kind`, `title`, `summary`, `url`, `occurredAt` (UTC), `meta` (validated per kind), `visibility` (public | private-detail), `hidden` (boolean), `idempotencyKey` (unique per source), `receivedAt`.
- Public kinds:
  - `workout.completed`: `meta` holds the workout type, duration, an optional exercise list with name, sets and reps, and an optional note.
  - `content.published`: `meta` holds the platform as an open string, the excerpt, an optional thumbnail URL, and the live URL.
  - `project.summary`: `meta` holds the project display name, the repo visibility, the commit count, and for public repos the list of commit SHAs and URLs.
  - `music.digest`: `meta` holds the top artists, a top track and the track count.
- Control and internal kinds: `event.retracted` (targets an idempotency key from the same source and sets `hidden`) and `commit.pushed` (internal, never listed).
- The schemas have no fields at all for body metrics, heart rate or location. Unknown keys are stripped, not stored.

### Request signing

- Header carries a timestamp and an HMAC-SHA256 signature computed over `timestamp + "." + rawBody`, with a per-source secret (`FITNESS_SECRET`, `CONTENT_SECRET`).
- The source is identified by a header and must match the payload's source.
- Signatures are compared in constant time.
- Requests whose timestamp is more than 5 minutes off in either direction are rejected.
- GitHub uses its own native signature scheme on its own route.

### Responses from ingest

| Status | Meaning                                      |
| ------ | -------------------------------------------- |
| `201`  | Created                                      |
| `200`  | Duplicate idempotency key, no change         |
| `401`  | Bad or missing signature, or stale timestamp |
| `422`  | Schema violation, with field paths           |
| `404`  | Retraction target not found                  |

### Freshness

- Successful ingest and the nightly job both refresh the activity cache tag. There are no WebSockets, server-sent events or client polling.
- The Now playing widget uses its own short revalidation window, independent of the tag.

### Time

- `Asia/Kolkata` is the canonical timezone for day grouping, day labels and the nightly job's notion of "today".
- The cron runs at 23:55 IST, scheduled in UTC in the Vercel config.

### AI summaries

- Model: `claude-haiku-5-5` through the Anthropic SDK, one call per project-day.
- The prompt rules:
  - 1 to 2 sentences, past tense, written for a portfolio reader
  - no file paths, secrets, URLs or internal identifiers
  - private repos get a stricter instruction
- Summaries are stored as events, so the LLM never runs at request time.

### Build order

1. Database and contract packages
2. Ingest endpoint, fixtures and sender CLI
3. Activity page and homepage teaser
4. GitHub App ingest
5. Last.fm widget and the nightly cron with summaries and digest

Each step can be shipped on its own.

### Configuration and secrets

| Name                    | Purpose                      |
| ----------------------- | ---------------------------- |
| `DATABASE_URL`          | Neon connection              |
| `FITNESS_SECRET`        | Signs fitness app events     |
| `CONTENT_SECRET`        | Signs content app events     |
| `GITHUB_WEBHOOK_SECRET` | Verifies GitHub App webhooks |
| `LASTFM_API_KEY`        | Last.fm API access           |
| `LASTFM_USERNAME`       | Whose scrobbles to read      |
| `ANTHROPIC_API_KEY`     | Nightly summaries            |
| `CRON_SECRET`           | Protects the cron route      |

### Framework note

This repo runs Next.js 16.3, whose conventions may differ from older versions. Implementers must read the bundled Next docs (route handlers, caching, tag revalidation, cron configuration) before writing code, as the project instructions require.

## Testing Decisions

- **What makes a good test here**: tests exercise external behavior at the module boundary and assert on observable outcomes: HTTP status and body from ingest, and the shape of `listFeed` output. They never assert on internal function calls, SQL or how the code is structured. Tests should survive a full internal refactor.
- **Runner**: `bun test` (Bun is already the package manager). This is a new tooling addition, since the repo has no tests yet and so no prior art.
- **Seam 1, the Activity module boundary**: tests call `ingest` with real `Request` objects built from the contract package's fixtures and sender helper, then read back through `listFeed`. Postgres runs in-process via PGlite with the real Drizzle schema and migrations, so there are no mocks for the database. Cases:
  - a valid signed event appears in the feed
  - bad signature → 401
  - stale and future timestamps → 401
  - source mismatch → 401
  - schema violation → 422 with field paths
  - forbidden private fields are stripped
  - a duplicate idempotency key creates no second row
  - a retraction hides the target, and an unknown target → 404
  - private-repo summaries come back with no commit detail
  - events near IST midnight group under the correct IST day
  - source filters and cursor pagination behave correctly
  - `commit.pushed` events never appear in the feed
- **Seam 2, the nightly job with injected adapters**: tests call `runNightly` with in-memory fakes for GitHub, Last.fm and the summarizer, against the same PGlite store. Cases:
  - writes one `project.summary` per project with commits
  - writes nothing for a project with no commits
  - private repos are summarized under the strict instruction and carry no SHAs
  - writes one `music.digest`, or none for a silent day
  - a rerun for the same date replaces rather than duplicates
  - a failing Last.fm adapter doesn't stop project summaries
- **Contract package**: covered indirectly through Seam 1 via its fixtures and sender. Additionally, one check that the generated JSON Schema is up to date with the Zod schemas.
- **Not tested**: UI components, the Next.js cache refresh itself, a live end-to-end run of the GitHub App, and Last.fm or Anthropic live calls.

## Out of Scope

- Building the fitness app or the content management app. Only the portfolio side and the contract are in scope.
- Any admin UI for editing or hiding events. Fixes are made in the Neon console or by sending retractions.
- Real-time push to open browser tabs (WebSockets, server-sent events, polling).
- Reading posts back from LinkedIn, Instagram or other platform APIs. The content app is the only content source.
- Per-track music events, Spotify direct integration, and listening history beyond daily digests.
- Health metrics such as body weight, heart rate, sleep or location.
- Comments, reactions or any visitor interaction with entries.
- RSS or JSON feeds of activity for external consumers.
- Analytics on the Activity page.
- Backfilling history from before launch, other than whatever fixtures are used for local development.

## Further Notes

- The fixtures plus the sender CLI are the stand-in for the two unbuilt apps. The Activity page should be fully demoable using fixtures and real GitHub data alone.
- Retraction targets an idempotency key, not an internal id, so source apps never need to know the portfolio's database ids.
- Vercel's Hobby plan allows one daily cron. That's why all daily work is bundled into one nightly job; if the plan changes, the job can be split without changing its interface.
- Future sources (e.g. reading, talks) should only need a new event kind in the contract package and a renderer. The ingest pipeline and table stay the same.
