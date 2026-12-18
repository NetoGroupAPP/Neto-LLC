import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
export const alt = "Neto LLC | Independent worlds. Shared ambition.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function Image() {
  const image = await readFile(
    join(process.cwd(), "public/images/universe/social-universe.png"),
  );
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "#06070a",
        color: "#eeede9",
        padding: 70,
        position: "relative",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      {/* ImageResponse renders this embedded source without an external request. */}
      <img
        src={`data:image/png;base64,${image.toString("base64")}`}
        alt=""
        width={1200}
        height={675}
        style={{
          position: "absolute",
          right: -68,
          top: -18,
          objectFit: "contain",
          opacity: 1,
        }}
      />
      <div
        style={{
          display: "flex",
          fontSize: 23,
          letterSpacing: 4,
          color: "#b6b9ac",
          marginBottom: 38,
        }}
      >
        NETO LLC
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 61,
          letterSpacing: -4,
          lineHeight: 1.08,
        }}
      >
        <span>Independent worlds.</span>
        <span style={{ color: "#a7ae99" }}>Shared ambition.</span>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 18,
          color: "#b6b9ac",
          position: "absolute",
          bottom: 65,
          left: 70,
        }}
      >
        TECHNOLOGY · BRANDS · GLOBAL OPPORTUNITIES
      </div>
    </div>,
    size,
  );
}
