import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { coupleNames, wedding } from "@/lib/wedding";

// The picture shown when the link is shared on WhatsApp, iMessage, etc.
export const alt = `${coupleNames}’s wedding invitation`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fonts = join(process.cwd(), "app/fonts");
const scriptFont = await readFile(join(fonts, "pinyon-script-latin-400-normal.woff"));
const serifFont = await readFile(join(fonts, "cormorant-garamond-latin-500-normal.woff"));

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(circle at 30% 20%, #7c1b25, #3d0a10 70%)",
          color: "#f3dfa6",
          fontFamily: "Cormorant",
          border: "18px solid #3d0a10",
          outline: "2px solid #d8b46a",
        }}
      >
        <div style={{ fontSize: 30, color: "#e2cdb6", letterSpacing: 2 }}>
          {`The ${wedding.families} families invite you to the wedding of`}
        </div>
        <div style={{ fontFamily: "Pinyon", fontSize: 150, lineHeight: 1.2, marginTop: 10 }}>{coupleNames}</div>
        <div style={{ width: 220, height: 2, background: "#d8b46a", margin: "16px 0 24px" }} />
        <div style={{ fontSize: 38, color: "#f5e9d8" }}>{wedding.dateRange}</div>
        <div style={{ fontSize: 30, color: "#e2cdb6", marginTop: 6 }}>{wedding.venueLine}</div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Pinyon", data: scriptFont, style: "normal", weight: 400 },
        { name: "Cormorant", data: serifFont, style: "normal", weight: 500 },
      ],
    },
  );
}
