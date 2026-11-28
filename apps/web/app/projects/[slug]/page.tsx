import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { PhoneFrame } from "@/components/phone-frame"
import { ScreenLightbox } from "@/components/screen-lightbox"
import { SigilMark } from "@/components/sigil-mark"
import { ThemeToggle } from "@/components/theme-toggle"
import { formatAddedOn, getProject, projects } from "@/lib/projects"

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}

  const title = `${project.name} — Apurva Narayan Pradhan`
  return {
    title,
    description: project.tagline,
    openGraph: {
      title,
      description: project.tagline,
      images: [{ url: project.ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.tagline,
      images: [project.ogImage],
    },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const host = new URL(project.url).host

  return (
    <div className="relative flex min-h-svh flex-col bg-background text-foreground">
      <ThemeToggle />

      <div className="relative mx-auto mt-6 flex w-full max-w-3xl flex-1 flex-col px-4 pb-10 sm:mt-6 sm:px-6 xl:px-0">
        <p className="pt-3 font-mono text-xs text-muted-foreground">
          <Link
            href="/"
            className="rounded-sm transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            Apurva Narayan Pradhan
          </Link>{" "}
          · projects
        </p>

        <main className="mt-6">
          <h1 className="flex items-center gap-3 text-3xl leading-tight font-bold tracking-tight">
            <SigilMark size={28} className="shrink-0" />
            {project.name}
          </h1>
          <p className="mt-2 text-[17px] font-medium text-foreground">
            {project.tagline}
          </p>

          <p className="mt-3 text-sm text-foreground/80">
            By{" "}
            <Link
              href="/"
              className="underline decoration-1 underline-offset-[3px]"
            >
              Apurva Narayan Pradhan
            </Link>
            , added {formatAddedOn(project.addedOn)}.{" "}
            <span className="font-mono text-[13px] text-muted-foreground">
              {project.type}
            </span>
          </p>

          <div className="max-w-[65ch]">
            {project.paragraphs.map((text) => (
              <p
                key={text}
                className="mt-2.5 text-sm leading-relaxed text-foreground/80"
              >
                {text}
              </p>
            ))}
          </div>

          <hr className="my-5 border-0 border-t border-border" />

          <section aria-labelledby="screens-heading">
            <h2 id="screens-heading" className="mb-4 text-base font-semibold">
              Screens
            </h2>
            <p className="-mt-2 mb-3 font-mono text-[11px] text-muted-foreground sm:hidden">
              swipe →
            </p>

            {/* Gallery: four across from sm; a swipeable snap row on phones. */}
            <ol className="-mx-4 flex snap-x snap-mandatory scroll-px-4 [scrollbar-width:none] gap-5 overflow-x-auto px-4 pt-1 pb-4 sm:mx-0 sm:grid sm:grid-cols-[repeat(4,minmax(0,164px))] sm:justify-between sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
              {project.screens.map((screen, i) => (
                <li
                  key={screen.src}
                  className="w-[58%] max-w-[240px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                >
                  <PhoneFrame>
                    <ScreenLightbox
                      src={screen.src}
                      alt={screen.alt}
                      title={screen.title}
                      width={screen.width}
                      height={screen.height}
                      highPriority={i === 0}
                    />
                  </PhoneFrame>
                  <h3 className="mt-2.5 flex gap-2 text-[13px] font-semibold">
                    <span
                      aria-hidden="true"
                      className="font-mono text-xs leading-5 font-normal text-muted-foreground"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {screen.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    {screen.text}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <hr className="my-5 border-0 border-t border-border" />

          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-muted-foreground">
            <span>{project.credit}</span>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline underline-offset-[3px]"
            >
              {host} ↗
            </a>
          </div>
        </main>
      </div>
    </div>
  )
}
