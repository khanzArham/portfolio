import { ImageResponse } from "next/og";
import { OG_SIZE, OgFrame, ogFonts } from "@/lib/og";
import { site } from "@/lib/site";
import { darkOgTokens } from "@/lib/tokens";

// Site default share card: name, role and positioning line.
export const alt = `${site.owner}, ${site.role}. ${site.positioning}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    <OgFrame theme="dark">
      <div
        style={{
          display: "flex",
          fontFamily: "Inter",
          fontSize: 30,
          color: darkOgTokens.accent,
        }}
      >
        {site.role}
      </div>
      <div
        style={{
          display: "flex",
          fontFamily: "Inter Display",
          fontSize: 96,
          lineHeight: 1.05,
        }}
      >
        {site.owner}
      </div>
      <div style={{ display: "flex", fontSize: 36, maxWidth: 960 }}>
        {site.positioning}
      </div>
    </OgFrame>,
    { ...size, fonts: await ogFonts() },
  );
}
