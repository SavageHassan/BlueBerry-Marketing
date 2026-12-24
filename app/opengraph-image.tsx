import { ImageResponse } from "next/og";

export const alt = "BlueBerry Marketing concept preview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0445af", color: "white", padding: 72 }}>
        <div style={{ fontSize: 40 }}>BlueBerry Marketing</div>
        <div style={{ fontSize: 84, lineHeight: 1.05, letterSpacing: -2 }}>AI-powered marketing that brings in qualified leads</div>
        <div style={{ fontSize: 30, color: "#e3ff75" }}>Concept preview prepared for BlueBerry Marketing</div>
      </div>
    ),
    size,
  );
}
