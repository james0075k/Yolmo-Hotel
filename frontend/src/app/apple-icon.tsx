import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// token-ok: mirrors --black and --white (Satori can't read CSS variables)
const BLACK = "#0a0a0a";
// token-ok: see above
const WHITE = "#ffffff";

/** Home-screen icon (iOS): the same monogram as icon.svg. */
export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: BLACK,
        color: WHITE,
        fontSize: 120,
        fontFamily: "serif",
      }}
    >
      Y
    </div>,
    size,
  );
}
