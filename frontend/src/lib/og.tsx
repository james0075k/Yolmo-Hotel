import { ImageResponse } from "next/og";

/*
 * Social share cards (Open Graph / Twitter), 1200×630. Typographic on brand colours: no photo dependency, fast, and
 * readable as a thumbnail. Satori can't read CSS variables, so the token values are mirrored here.
 */

// token-ok: mirrors --black / --color-band-muted / --line / --white in src/styles/tokens.css
const C = { black: "#0a0a0a", grey: "#a3a3a3", rule: "#e5e5e5", white: "#ffffff" };

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = "Yolmo Hotel, Ilam, Nepal";

export function ogCard({ kicker, title, detail }: { kicker: string; title: string; detail?: string }): ImageResponse {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: C.black,
        color: C.white,
        fontFamily: "serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: 56, height: 1, background: C.rule }} />
        <div
          style={{
            fontSize: 22,
            letterSpacing: 7,
            color: C.grey,
            fontFamily: "sans-serif",
            textTransform: "uppercase",
          }}
        >
          {kicker}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ fontSize: title.length > 40 ? 64 : 84, lineHeight: 1.08, maxWidth: 1000 }}>{title}</div>
        {detail && (
          <div style={{ fontSize: 34, color: C.grey, fontFamily: "sans-serif", maxWidth: 1000 }}>{detail}</div>
        )}
      </div>
      <div
        style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontFamily: "sans-serif" }}
      >
        <div style={{ fontSize: 40, fontFamily: "serif" }}>Yolmo Hotel</div>
        <div style={{ fontSize: 22, letterSpacing: 7, color: C.grey, textTransform: "uppercase" }}>Ilam · Nepal</div>
      </div>
    </div>,
    OG_SIZE,
  );
}
