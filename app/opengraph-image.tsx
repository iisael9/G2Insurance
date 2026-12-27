import { ImageResponse } from "next/og";

export const alt = "G2 Business & Auto Insurance — business and auto insurance in Ontario, CA";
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
          backgroundColor: "#fbf9f6",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "22px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <div style={{ width: "52px", height: "12px", backgroundColor: "#c8202b" }} />
            <div style={{ width: "72px", height: "12px", backgroundColor: "#c8202b" }} />
            <div style={{ width: "40px", height: "12px", backgroundColor: "#6e1319" }} />
          </div>
          <div style={{ display: "flex", color: "#1c1714", fontSize: "26px", letterSpacing: "5px", fontWeight: 700 }}>
            G2 BUSINESS &amp; AUTO INSURANCE
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              color: "#1c1714",
              fontSize: "82px",
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: "-1px",
              textTransform: "uppercase",
              maxWidth: "1020px",
            }}
          >
            Business &amp; auto insurance in
          </div>
          <div
            style={{
              display: "flex",
              color: "#c8202b",
              fontSize: "82px",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-1px",
              textTransform: "uppercase",
            }}
          >
            Ontario, CA
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #e3dbd1",
            paddingTop: "26px",
            fontSize: "24px",
            color: "#6a6158",
          }}
        >
          <div style={{ display: "flex" }}>(909) 493-3220 · Independent broker</div>
          <div style={{ display: "flex" }}>CA License #0K53440</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
