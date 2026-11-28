import type { ReactNode } from "react"

type SocialLinkProps = {
  href: string
  label: string
  icon: ReactNode
}

export function SocialLink({ href, label, icon }: SocialLinkProps) {
  const external = !href.startsWith("mailto:")

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      data-cuelume-toggle="tick"
      className="inline-flex items-center gap-1.5 text-[15px] whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <span
        aria-hidden="true"
        className="inline-flex shrink-0 items-center justify-center"
      >
        {icon}
      </span>
      <span>{label}</span>
    </a>
  )
}
