"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

type DitherVeilProps = {
  ditherSrc: string
  cleanSrc: string
  alt: string
  size: number
  className?: string
  /** Reveal radius in px. */
  radius?: number
}

/**
 * A dithered photo that the pointer "burns through" to full colour.
 * The dithered image is the base; the clean image sits on top, masked by a
 * soft radial gradient that follows the pointer (CSS variables, no re-render).
 * Touch: tap toggles the colour photo. Reduced motion: plain crossfade.
 */
export function DitherVeil({
  ditherSrc,
  cleanSrc,
  alt,
  size,
  className = "",
  radius = 56,
}: DitherVeilProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const lastPointerType = useRef("mouse")
  const [reduced, setReduced] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [toggled, setToggled] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  const track = (e: React.PointerEvent) => {
    lastPointerType.current = e.pointerType
    const el = ref.current
    if (!el || e.pointerType === "touch") return
    const rect = el.getBoundingClientRect()
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`)
    el.style.setProperty("--my", `${e.clientY - rect.top}px`)
  }

  const onPointerEnter = (e: React.PointerEvent) => {
    track(e)
    if (e.pointerType !== "touch") setHovering(true)
  }
  const onPointerLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== "touch") setHovering(false)
  }
  const onClick = (e: React.MouseEvent) => {
    if (lastPointerType.current === "touch") {
      e.preventDefault() // tap toggles colour instead of following the link
      setToggled((v) => !v)
    }
  }

  const useMask = !reduced && !toggled
  const visible = toggled || hovering
  const mask = `radial-gradient(circle ${radius}px at var(--mx, 50%) var(--my, 50%), #000 40%, transparent 100%)`

  return (
    <span
      ref={ref}
      role="presentation"
      onPointerEnter={onPointerEnter}
      onPointerDown={track}
      onPointerMove={track}
      onPointerLeave={onPointerLeave}
      onClick={onClick}
      className={`relative inline-block overflow-hidden rounded-[28%] ${className}`}
    >
      <Image
        src={ditherSrc}
        alt={alt}
        width={size}
        height={size}
        sizes={`${size * 2}px`}
        preload
        className="block size-full object-cover grayscale"
      />
      <Image
        src={cleanSrc}
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        sizes={`${size * 2}px`}
        className="absolute inset-0 size-full object-cover transition-opacity duration-300 ease-out"
        style={{
          opacity: visible ? 1 : 0,
          WebkitMaskImage: useMask ? mask : undefined,
          maskImage: useMask ? mask : undefined,
        }}
      />
    </span>
  )
}
