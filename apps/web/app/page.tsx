import {
  ArrowUpRight01Icon,
  Bookmark03Icon,
  GithubIcon,
  InstagramIcon,
  Linkedin01Icon,
  Mail01Icon,
  NewTwitterIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import Link from "next/link"

import { DitherVeil } from "@/components/dither-veil"
import { SigilMark } from "@/components/sigil-mark"
import { SocialLink } from "@/components/social-link"
import { ThemeToggle } from "@/components/theme-toggle"
import { projects } from "@/lib/projects"

const socialLinks = [
  {
    id: "x",
    href: "https://x.com/apurvanpradhan",
    label: "X",
    icon: NewTwitterIcon,
  },
  {
    id: "instagram",
    href: "https://www.instagram.com/apurvanpradhan/",
    label: "Instagram",
    icon: InstagramIcon,
  },
  {
    id: "linkedin",
    href: "https://www.linkedin.com/in/apurva-narayan-pradhan-531946415",
    label: "LinkedIn",
    icon: Linkedin01Icon,
  },
  {
    id: "substack",
    href: "https://substack.com/@apurvanpradhan",
    label: "Substack",
    icon: Bookmark03Icon,
  },
  {
    id: "github",
    href: "https://github.com/apurvaNpradhan",
    label: "GitHub",
    icon: GithubIcon,
  },
  {
    id: "email",
    href: "mailto:apurvanarayanpradhan@gmail.com",
    label: "Email",
    icon: Mail01Icon,
  },
]

export default function Page() {
  return (
    <div className="relative flex min-h-svh flex-col bg-background text-foreground">
      <ThemeToggle />

      <div className="relative mx-auto mt-6 flex w-full max-w-3xl flex-1 flex-col px-4 sm:mt-10 sm:px-6 xl:px-0">
        <header className="pt-3">
          <Link
            className="inline-flex rounded-[28%] text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
            href="/"
            aria-label="Apurva Narayan Pradhan home"
          >
            <DitherVeil
              ditherSrc="/profile-dither.png"
              cleanSrc="/profile-clean.jpg"
              alt="Apurva Narayan Pradhan"
              size={80}
              radius={56}
              className="size-16 sm:size-20"
            />
          </Link>

          <div className="mt-7 sm:mt-9">
            <h1 className="text-3xl leading-tight font-semibold tracking-tight sm:text-[36px]">
              Apurva Narayan Pradhan
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              I build small, quiet software. Currently making Sigil, a strength
              log for lifters.
            </p>
            <nav
              aria-label="Social links"
              className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-5"
            >
              {socialLinks.map((link) => (
                <SocialLink
                  key={link.id}
                  href={link.href}
                  label={link.label}
                  icon={
                    <HugeiconsIcon
                      icon={link.icon}
                      size={18}
                      strokeWidth={1.8}
                    />
                  }
                />
              ))}
            </nav>
          </div>
        </header>

        <main className="flex-1 pt-12 sm:pt-16" aria-label="Main content">
          <h2 className="mb-2 font-mono text-xs text-muted-foreground">
            Projects
          </h2>
          {projects.map((project) => (
            <div
              key={project.slug}
              className="relative -mx-4 rounded-sm border border-transparent transition-colors focus-within:border-border/70 hover:border-border/70 hover:bg-muted/40"
            >
              <Link
                href={`/projects/${project.slug}`}
                data-cuelume-toggle="tick"
                className="block rounded-sm px-4 py-4 pr-12 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <h3 className="flex items-center gap-2 text-base font-medium">
                  <SigilMark size={18} />
                  <span>{project.name}</span>
                  <time
                    dateTime={project.addedOn}
                    className="font-mono text-xs font-normal text-muted-foreground"
                  >
                    {project.addedOn}
                  </time>
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {project.tagline}
                </p>
              </Link>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.name} website`}
                data-cuelume-toggle="tick"
                className="absolute top-3 right-3 z-10 inline-flex size-8 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <HugeiconsIcon
                  icon={ArrowUpRight01Icon}
                  size={18}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </a>
            </div>
          ))}
        </main>
      </div>
    </div>
  )
}
