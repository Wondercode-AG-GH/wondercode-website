import { ImageResponse } from "next/og";
import { getContent } from "@/content";
import { isLocale } from "@/lib/site";

export const alt = "Wondercode";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const beamHeights = [90, 140, 210, 300, 380, 440, 380, 470, 520, 430, 340, 400, 300, 220, 150, 110];

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const content = getContent(isLocale(locale) ? locale : "de");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#030303",
          color: "#ededed",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: 40,
            bottom: 0,
            display: "flex",
            alignItems: "flex-end",
            gap: 20,
          }}
        >
          {beamHeights.map((height, index) => (
            <div
              key={index}
              style={{
                width: 4,
                height,
                background: "linear-gradient(to top, #00ff88, rgba(0,255,136,0))",
              }}
            />
          ))}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 72,
            width: "100%",
          }}
        >
          <div style={{ fontSize: 34, color: "#03fc74", letterSpacing: -1 }}>wondercode</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 760 }}>
            <div style={{ fontSize: 92, lineHeight: 1, letterSpacing: -4 }}>{content.home.h1.replace("|", " ")}</div>
            <div style={{ fontSize: 30, color: "#b5b5b5" }}>
              Data Warehouse · Software · AI · Salesforce
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
