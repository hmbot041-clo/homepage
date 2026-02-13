import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, #eef6ff 0%, #ffffff 60%)",
          padding: 72,
          color: "#101828",
        }}
      >
        <div style={{ fontSize: 36, fontWeight: 700, color: "#1363df" }}>꿈꾸는 학원</div>
        <div
          style={{
            marginTop: 24,
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.2,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <span>중·고 수학·과학</span>
          <span>개념부터 실전까지</span>
        </div>
        <div style={{ marginTop: 28, fontSize: 30, color: "#344054" }}>
          서울 강서구 방화대로34길 73
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
