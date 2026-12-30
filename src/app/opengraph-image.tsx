import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name}, ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const mascot = readFileSync(
    join(process.cwd(), "public/mascot/mascot-default.svg"),
    "base64",
  );
  const ring = {
    position: "absolute" as const,
    borderRadius: "50%",
    border: "2px solid #4a51b5",
  };

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          background: "#171c4b",
          color: "white",
          padding: 72,
        }}
      >
        <div style={{ ...ring, width: 460, height: 460, right: 10, top: 85 }} />
        <div style={{ ...ring, width: 640, height: 640, right: -80, top: -5 }} />
        <div style={{ display: "flex", flexDirection: "column", width: 700 }}>
          <div style={{ fontSize: 30, color: "#d4af7c" }}>{site.name}</div>
          <div style={{ fontSize: 62, lineHeight: 1.12, marginTop: 22 }}>
            {site.tagline.join(" ")}
          </div>
          <div style={{ fontSize: 30, color: "#d6e5fa", marginTop: 30 }}>
            {site.title}
          </div>
        </div>
        <img
          src={`data:image/svg+xml;base64,${mascot}`}
          alt=""
          width={340}
          height={269}
          style={{ position: "absolute", right: 70, top: 180 }}
        />
      </div>
    ),
    size,
  );
}
