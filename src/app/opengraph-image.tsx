import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "ClarixForge Technologies — Websites, Custom Software & AI Solutions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #09090B 0%, #141210 55%, #1E170E 100%)",
          color: "#F7F5F0",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "12px",
                border: "2px solid #E89B3C",
                background: "#111115",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: "20px",
                color: "#F5C77E",
              }}
            >
              CF
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "26px", fontWeight: 700 }}>ClarixForge Technologies</span>
              <span style={{ fontSize: "14px", color: "#A1A1AA" }}>clarixforge.com</span>
            </div>
          </div>
          <div
            style={{
              fontSize: "15px",
              color: "#F5C77E",
              border: "1px solid rgba(232,155,60,0.45)",
              borderRadius: "999px",
              padding: "8px 18px",
            }}
          >
            India • US • UK • Australia
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "960px" }}>
          <div style={{ fontSize: "58px", fontWeight: 700, lineHeight: 1.1 }}>
            Building Intelligent Digital Solutions.
          </div>
          <div style={{ fontSize: "24px", color: "#A1A1AA", lineHeight: 1.4 }}>
            Websites • E-commerce Stores • Custom Software &amp; CRMs • 24/7 AI Chatbots
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "22px",
            fontSize: "18px",
            color: "#E4E4E7",
          }}
        >
          <span>Founded by Abhinav Singh</span>
          <span style={{ color: "#F5C77E" }}>WhatsApp: +91 93528 96072</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
