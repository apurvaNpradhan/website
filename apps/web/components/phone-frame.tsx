import type { ReactNode } from "react"

/**
 * A minimal CSS phone (Android-style punch-hole) around a screenshot.
 * The device stays dark in both themes, like a real phone.
 */
export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative rounded-[22px] bg-neutral-900 p-[5px] shadow-[0_1px_0_0_rgb(255_255_255/0.08)_inset,0_0_0_1px_rgb(0_0_0/0.9),0_18px_40px_-16px_rgb(0_0_0/0.55)] ring-1 ring-neutral-700/60 dark:ring-neutral-700/80">
      {/* side buttons */}
      <span
        aria-hidden="true"
        className="absolute top-[18%] -right-[2px] h-[9%] w-[2px] rounded-r-sm bg-neutral-700"
      />
      <span
        aria-hidden="true"
        className="absolute top-[31%] -right-[2px] h-[14%] w-[2px] rounded-r-sm bg-neutral-700"
      />
      <div className="relative overflow-hidden rounded-[17px] bg-black">
        {children}
        {/* punch-hole camera */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[1.4%] left-1/2 size-[5px] -translate-x-1/2 rounded-full bg-black ring-1 ring-neutral-800"
        />
      </div>
    </div>
  )
}
