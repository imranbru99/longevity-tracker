import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#3c3833",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ width: 14, height: 22, background: "#f4f1eb", display: "flex", flexDirection: "column", justifyContent: "space-around", padding: 2 }}>
          <div style={{ height: 3, background: "#4f5d32", display: "flex" }} />
          <div style={{ height: 3, background: "#8a8175", display: "flex" }} />
          <div style={{ height: 3, background: "#4f5d32", display: "flex" }} />
        </div>
      </div>
    ),
    size,
  );
}
