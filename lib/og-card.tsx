import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

const fontDir = path.join(process.cwd(), "assets", "fonts");
let fonts: Promise<{ name: string; data: Buffer; weight: 500 | 700; style: "normal" }[]> | null = null;

/** Space Grotesk (the site's display face), loaded once per server instance. */
function loadFonts() {
  fonts ??= Promise.all([
    readFile(path.join(fontDir, "SpaceGrotesk-500.woff")),
    readFile(path.join(fontDir, "SpaceGrotesk-700.woff"))
  ]).then(([medium, bold]) => [
    { name: "Space Grotesk", data: medium, weight: 500 as const, style: "normal" as const },
    { name: "Space Grotesk", data: bold, weight: 700 as const, style: "normal" as const }
  ]);
  return fonts;
}

export const OG_SIZE = { width: 1200, height: 630 };
export const SITE_URL = "https://gabriel.work.lacouronneindia.com";

const ACCENT_HEX: Record<string, string> = {
  aurora: "#78ffb7",
  ion: "#32d7ff",
  plasma: "#ff5df7",
  ember: "#f7b955"
};

// Fixed star positions so every render looks the same
const STARS = Array.from({ length: 46 }, (_, i) => ({
  x: (i * 263) % 1200,
  y: (i * 157) % 630,
  r: 1 + (i % 3)
}));

function Bracket({ corner, color }: { corner: "tl" | "tr" | "bl" | "br"; color: string }) {
  // The image renderer rejects undefined style values, so only set the keys we need
  const line = `2px solid ${color}`;
  const style: Record<string, string | number> = { position: "absolute", width: 34, height: 34, display: "flex" };
  if (corner.includes("t")) {
    style.top = 28;
    style.borderTop = line;
  } else {
    style.bottom = 28;
    style.borderBottom = line;
  }
  if (corner.includes("l")) {
    style.left = 28;
    style.borderLeft = line;
  } else {
    style.right = 28;
    style.borderRight = line;
  }
  return <div style={style} />;
}

/** Link-preview card in the site's HUD style: used by LinkedIn, X, Slack, WhatsApp etc. */
export async function ogCard({
  kicker,
  title,
  footer,
  accent = "ion"
}: {
  kicker: string;
  title: string;
  footer: string;
  accent?: string;
}) {
  const color = ACCENT_HEX[accent] ?? ACCENT_HEX.ion;
  const titleSize = title.length > 70 ? 58 : title.length > 40 ? 68 : 80;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#05060f",
          backgroundImage: `radial-gradient(circle at 82% 18%, ${color}33, transparent 45%), radial-gradient(circle at 12% 88%, #32d7ff22, transparent 40%)`,
          color: "white",
          fontFamily: "Space Grotesk",
          fontWeight: 500
        }}
      >
        {STARS.map((s, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: s.x,
              top: s.y,
              width: s.r,
              height: s.r,
              borderRadius: 999,
              backgroundColor: "rgba(255,255,255,0.55)"
            }}
          />
        ))}

        {/* Planet with ring, top right */}
        <div
          style={{
            position: "absolute",
            right: 96,
            top: 74,
            width: 150,
            height: 150,
            borderRadius: 999,
            backgroundImage: "radial-gradient(circle at 32% 30%, #6fd6ff, #1f6b88 55%, #08243c 100%)",
            display: "flex"
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 56,
            top: 128,
            width: 230,
            height: 44,
            borderRadius: 999,
            border: "2px solid rgba(50,215,255,0.6)",
            transform: "rotate(-14deg)",
            display: "flex"
          }}
        />

        <Bracket corner="tl" color={color} />
        <Bracket corner="tr" color={color} />
        <Bracket corner="bl" color={color} />
        <Bracket corner="br" color={color} />

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "84px 92px 78px", width: "100%" }}>
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 6, color, fontWeight: 700 }}>{kicker}</div>
          <div
            style={{
              display: "flex",
              fontSize: titleSize,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -1,
              maxWidth: 860
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 26, color: "rgba(255,255,255,0.75)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ display: "flex", width: 12, height: 12, borderRadius: 999, backgroundColor: color }} />
              <span>{footer}</span>
            </div>
            <span style={{ color: "rgba(255,255,255,0.5)" }}>gabriel.work.lacouronneindia.com</span>
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: await loadFonts() }
  );
}
