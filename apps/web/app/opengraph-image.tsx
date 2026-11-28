import { readFile } from "node:fs/promises"
import { join } from "node:path"

import { ImageResponse } from "next/og"

export const alt = "Apurva Narayan Pradhan"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function Image() {
  const photo = await readFile(
    join(process.cwd(), "public/profile-dither.png"),
    "base64"
  )

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "#0a0a0a",
        color: "#fafafa",
        padding: 80,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: 640 }}>
        <div
          style={{
            fontSize: 68,
            fontWeight: 600,
            letterSpacing: -2,
            lineHeight: 1.1,
          }}
        >
          Apurva Narayan Pradhan
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 32,
            lineHeight: 1.35,
            color: "#a3a3a3",
          }}
        >
          I build small, quiet software. Currently making Sigil, a strength log
          for lifters.
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`data:image/png;base64,${photo}`}
        alt=""
        width={340}
        height={340}
        style={{ borderRadius: "28%", objectFit: "cover" }}
      />
    </div>,
    size
  )
}
