import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

// Social preview card, generated at build time in the site's colors.
export const alt = `${siteConfig.name}: ${siteConfig.typewriter.roles.join(", ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#ffffff",
          background: "linear-gradient(180deg, #272727 0%, #121212 72%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 9999,
              background: "#1ed760",
              color: "#000000",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            {siteConfig.initials}
          </div>
          <div style={{ fontSize: 28, color: "#b3b3b3" }}>{siteConfig.location}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
            {siteConfig.name}
          </div>
          <div style={{ marginTop: 24, fontSize: 36, color: "#b3b3b3" }}>
            {siteConfig.typewriter.roles.join("  ·  ")}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
