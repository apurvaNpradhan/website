"use client"

import { bind } from "cuelume"
import { useEffect } from "react"

export function CuelumeProvider() {
  useEffect(() => {
    bind()
  }, [])

  return null
}
