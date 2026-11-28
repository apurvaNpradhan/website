import { Geist, Geist_Mono } from "next/font/google"
import type { Metadata } from "next"

import "@workspace/ui/globals.css"
import "@/components/pullcord.css"
import { CuelumeProvider } from "@/components/cuelume-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@workspace/ui/lib/utils"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const bio =
  "I build small, quiet software. Currently making Sigil, a strength log for lifters."

// TODO: the production domain is not recorded anywhere in the repo. Set
// NEXT_PUBLIC_SITE_URL (e.g. https://example.com) so OG image URLs are absolute.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Apurva Narayan Pradhan",
  description: bio,
  openGraph: {
    title: "Apurva Narayan Pradhan",
    description: bio,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Apurva Narayan Pradhan",
    description: bio,
  },
  icons: {
    icon: [
      { url: "/favicons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      {
        url: "/favicons/favicon-196x196.png",
        sizes: "196x196",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/favicons/apple-touch-icon-180x180.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        geist.variable
      )}
    >
      <body>
        <ThemeProvider>
          <CuelumeProvider />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
