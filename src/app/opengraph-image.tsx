import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/content/site";

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const fontBuffer = await readFile(
    path.join(process.cwd(), "src/assets/fonts/Tajawal-Bold.ttf")
  );
  const fontData = fontBuffer.buffer.slice(
    fontBuffer.byteOffset,
    fontBuffer.byteOffset + fontBuffer.byteLength
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 80px",
          backgroundColor: "#0B3F49",
          color: "#F3EDE2",
          border: "14px solid #0B5563",
          fontFamily: "Tajawal",
          position: "relative",
        }}
      >
        {/* Lignes topographiques crème subtiles en fond */}
        <svg
          width="1200"
          height="630"
          viewBox="0 0 1200 630"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            opacity: 0.14,
          }}
        >
          {[70, 125, 180, 235, 290, 345].map((r) => (
            <ellipse
              key={r}
              cx="220"
              cy="315"
              rx={r * 1.25}
              ry={r * 0.78}
              fill="none"
              stroke="#F3EDE2"
              strokeWidth="1.2"
            />
          ))}
          {[60, 110, 160, 210, 260].map((r) => (
            <ellipse
              key={`r-${r}`}
              cx="1020"
              cy="140"
              rx={r * 1.25}
              ry={r * 0.78}
              fill="none"
              stroke="#B08D3C"
              strokeWidth="1.2"
            />
          ))}
        </svg>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(176,141,60,0.45)",
            paddingBottom: "22px",
            fontSize: 26,
            color: "#B08D3C",
          }}
        >
          <span>{siteConfig.contact.phoneDisplay}</span>
          <span>أوريكة، بوميا — مراكش</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            textAlign: "right",
            gap: "18px",
          }}
        >
          <div style={{ fontSize: 56, fontWeight: 700, color: "#F3EDE2" }}>
            {siteConfig.name}
          </div>
          <div style={{ fontSize: 30, color: "#9DBEC1" }}>
            {siteConfig.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(243,237,226,0.2)",
            paddingTop: "22px",
            fontSize: 24,
            color: "#F3EDE2",
          }}
        >
          <span style={{ color: "#B08D3C" }}>100–150 درهم</span>
          <span>طيلة أيام الأسبوع • 09:00 – 19:00</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Tajawal",
          data: fontData,
          weight: 700,
          style: "normal",
        },
      ],
    }
  );
}
