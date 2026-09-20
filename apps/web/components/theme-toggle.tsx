"use client"

import { useTheme } from "next-themes"
import { play } from "cuelume"
import { useSyncExternalStore } from "react"

import { PullCord } from "@/components/pullcord"

const subscribe = () => () => {}
const getClientSnapshot = () => true
const getServerSnapshot = () => false

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  )

  return (
    <PullCord
      ariaLabel="Toggle theme"
      pulled={mounted && resolvedTheme === "dark"}
      onPull={() => {
        setTheme(resolvedTheme === "dark" ? "light" : "dark")
        play("tick")
      }}
    />
  )
}
