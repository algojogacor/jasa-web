import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const runtime = "edge";
export const alt = `${siteConfig.name} — ${siteConfig.roleLabel}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Dynamic OG image — ARYA neobrutalism social card.
 * Renders the brand monogram, headline, role label, and availability status.
 */
export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f6efe0",
          color: "#161513",
          padding: 60,
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Decorative shapes */}
        <div
          style={{
            position: "absolute",
            top: 40,
            right: 40,
            width: 80,
            height: 80,
            background: "#ffd84d",
            border: "4px solid #161513",
            borderRadius: 12,
            transform: "rotate(12deg)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 40,
            fontWeight: 900,
          }}
        >
          A
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 180,
            right: 120,
            width: 50,
            height: 50,
            background: "#ff5a7a",
            border: "4px solid #161513",
            borderRadius: "50%",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 200,
            left: 540,
            width: 40,
            height: 40,
            background: "#2bb3a3",
            border: "4px solid #161513",
            transform: "rotate(45deg)",
            display: "flex",
          }}
        />

        {/* Top: brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 70,
              height: 70,
              background: "#2347d6",
              border: "4px solid #161513",
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 44,
              fontWeight: 900,
              color: "#fffdf6",
            }}
          >
            A
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 40, fontWeight: 900, letterSpacing: -1 }}>ARYA</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#5c584f", letterSpacing: 2 }}>
              {siteConfig.roleLabel}
            </div>
          </div>
        </div>

        {/* Middle: headline */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: -2,
              textTransform: "uppercase",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            <span>WEBSITES.</span>
            <span>SYSTEMS.</span>
            <span>BOTS. AI.</span>
          </div>
          <div
            style={{
              fontSize: 44,
              fontWeight: 900,
              lineHeight: 1.1,
              marginTop: 16,
              background: "#ffd84d",
              padding: "4px 12px",
              display: "flex",
              alignSelf: "flex-start",
              border: "4px solid #161513",
            }}
          >
            BUILT TO ACTUALLY WORK.
          </div>
        </div>

        {/* Bottom: availability + url */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              background: "#161513",
              color: "#fffdf6",
              padding: "12px 20px",
              border: "4px solid #161513",
              borderRadius: 8,
            }}
          >
            <div
              style={{
                width: 14,
                height: 14,
                background: "#2bb3a3",
                borderRadius: "50%",
                border: "3px solid #fffdf6",
              }}
            />
            <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: 1 }}>
              {siteConfig.availabilityStatus}
            </div>
          </div>
          <div style={{ fontSize: 20, fontWeight: 700, color: "#5c584f" }}>
            arya.aryariap.my.id
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
