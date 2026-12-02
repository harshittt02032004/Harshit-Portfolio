import { ImageResponse } from "next/og";

export const alt = "Harshit Pandey — Building Digital Experiences. Automating Business Growth.";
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
          padding: 72,
          background:
            "radial-gradient(circle at 85% 10%, rgba(139,92,246,0.45), transparent 45%), radial-gradient(circle at 5% 100%, rgba(47,123,255,0.45), transparent 50%), #090B10",
          color: "#F5F7FB",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#38D6EE" }}>HARSHIT PANDEY</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 700, lineHeight: 1.08 }}>
          <span>Building Digital Experiences.</span>
          <span style={{ color: "#A78BFA" }}>Automating Business Growth.</span>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#9AA3B5" }}>
          Technology Associate · Freelance Web Developer · CRM &amp; Automation Specialist
        </div>
      </div>
    ),
    size
  );
}
