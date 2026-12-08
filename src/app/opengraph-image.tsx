import { ImageResponse } from "next/og";

export const alt = "Lock&Key: your office door now knows who's in";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#FBFAF7",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          color: "#24262B",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 34, fontWeight: 700 }}>
            <div style={{ width: 52, height: 52, borderRadius: 26, background: "#EFCFC8", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 16, height: 16, borderRadius: 8, background: "#24262B" }} />
            </div>
            Lock&amp;Key
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.02, letterSpacing: -3 }}>
            <span style={{ fontWeight: 300 }}>Your office door</span>
            <span style={{ fontWeight: 700 }}>now knows who&apos;s in.</span>
          </div>
          <div style={{ fontSize: 28, color: "#6F727A" }}>Face check-in · door unlock · live attendance</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", width: 330 }}>
          <div
            style={{
              width: 260,
              height: 420,
              borderRadius: 130,
              background: "#F4EADF",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              border: "2px solid #ECE8E1",
            }}
          >
            <span style={{ fontSize: 170, fontWeight: 300, lineHeight: 1 }}>7</span>
            <span style={{ fontSize: 24, color: "#6F727A" }}>of 10 people are in</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
