"use client"

import Image from "next/image"
import { useRef } from "react"

type ScreenLightboxProps = {
  src: string
  alt: string
  title: string
  width: number
  height: number
  thumbClassName?: string
  /** Fetch this thumbnail first (the likely LCP image). */
  highPriority?: boolean
}

export function ScreenLightbox({
  src,
  alt,
  title,
  width,
  height,
  thumbClassName,
  highPriority = false,
}: ScreenLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  return (
    <>
      <button
        type="button"
        aria-label={`View ${title} screenshot full size`}
        onClick={() => dialogRef.current?.showModal()}
        className={`block w-full cursor-zoom-in rounded-[inherit] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${thumbClassName ?? ""}`}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(min-width: 640px) 164px, min(58vw, 240px)"
          loading="eager"
          fetchPriority={highPriority ? "high" : "auto"}
          className="block h-auto w-full rounded-[inherit]"
        />
      </button>
      {/* Escape closes natively; click-to-close is a pointer convenience. */}
      {/* oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */}
      <dialog
        ref={dialogRef}
        aria-label={title}
        onClick={() => dialogRef.current?.close()}
        className="m-auto max-h-none max-w-none cursor-zoom-out overflow-visible border-0 bg-transparent p-0 backdrop:bg-black/80"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="90svh"
          className="block h-auto max-h-[90svh] w-auto max-w-[92vw] rounded-2xl"
        />
      </dialog>
    </>
  )
}
