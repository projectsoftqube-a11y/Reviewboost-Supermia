import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { B_OUTLINE, B_STAR } from "@/components/layout/logo";

/**
 * The 1200 × 630 share image (Open Graph + X/Twitter). Built at compile time with the site's own
 * fonts (src/assets/fonts) and brand colours. Satori can't read CSS variables, so the hex values
 * below mirror the tokens in globals.css.
 */
export const ogSize = { width: 1200, height: 630 };
export const ogAlt =
  "ReviewBoost: more 5-star Google reviews from one QR scan, with private feedback and AI replies";

const C = {
  blue: "#3b7df2",
  red: "#e5483a",
  yellow: "#f7b708",
  green: "#2e9e55",
  ink: "#1b1e23",
  copy: "#42464d",
  line: "#e3e6eb",
  blueSoft: "#e9f1fe",
};

/**
 * Font files are subsets of Google Sans (OFL) with the GSUB table removed: satori's parser can't read
 * its extension lookups, and the card needs no ligatures. Cached, so the image is prerendered at build.
 */
async function loadFonts() {
  "use cache";
  cacheLife("max");
  const dir = join(process.cwd(), "src/assets/fonts");
  const [regular, bold] = await Promise.all([
    readFile(join(dir, "GoogleSans-Regular.ttf")),
    readFile(join(dir, "GoogleSansFlex-Bold.ttf")),
  ]);
  return { regular: new Uint8Array(regular), bold: new Uint8Array(bold) };
}

const WORD: [string, string][] = [
  ["R", C.red],
  ["e", C.blue],
  ["v", C.yellow],
  ["i", C.red],
  ["e", C.green],
  ["w", C.yellow],
];
const OOST: [string, string][] = [
  ["o", C.green],
  ["o", C.red],
  ["s", C.blue],
  ["t", C.green],
];

function Mark({ size }: { size: number }) {
  return (
    <svg width={(size * 1297) / 1432} height={size} viewBox="0 0 1297 1432">
      <path d={B_OUTLINE} fillRule="evenodd" fill={C.blue} />
      <path d={B_STAR} fill={C.yellow} />
    </svg>
  );
}

function Star({ size, fill }: { size: number; fill: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path
        fill={fill}
        d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"
      />
    </svg>
  );
}

export async function renderOgImage() {
  const fonts = await loadFonts();
  const regular = fonts.regular.slice().buffer;
  const bold = fonts.bold.slice().buffer;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#ffffff",
        fontFamily: "Google Sans",
        color: C.ink,
      }}
    >
      <div style={{ flex: 1, display: "flex" }}>
        {/* left: wordmark, headline, proof points */}
        <div
          style={{
            width: 700,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 0 56px 72px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              fontFamily: "Google Sans Flex",
              fontSize: 46,
              lineHeight: 1,
            }}
          >
            {WORD.map(([ch, color], i) => (
              <span key={i} style={{ color }}>
                {ch}
              </span>
            ))}
            {/* lifted so the B sits on the text baseline, not the descender line */}
            <div style={{ display: "flex", margin: "0 1px 7px 3px" }}>
              <Mark size={34} />
            </div>
            {OOST.map(([ch, color], i) => (
              <span key={i} style={{ color }}>
                {ch}
              </span>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontFamily: "Google Sans Flex",
                fontSize: 66,
                lineHeight: 1.04,
                letterSpacing: "-0.035em",
                textWrap: "balance",
              }}
            >
              More 5-star Google reviews from one QR scan.
            </div>
            <div style={{ marginTop: 24, fontSize: 27, lineHeight: 1.4, color: C.copy }}>
              Happy customers go straight to Google. Unhappy ones tell you privately first.
            </div>
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            {[
              ["Policy-safe", C.blue],
              ["Private feedback", C.red],
              ["AI replies", C.green],
            ].map(([label, color]) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "10px 16px",
                  border: `2px solid ${C.line}`,
                  fontSize: 22,
                  color: C.ink,
                }}
              >
                <div style={{ width: 12, height: 12, background: color }} />
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* right: blue slab with a review card */}
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "48px 48px 40px 24px",
            background: C.blue,
            backgroundImage: "radial-gradient(rgba(255,255,255,0.22) 1.5px, transparent 2px)",
            backgroundSize: "24px 24px",
          }}
        >
          <div
            style={{
              width: 330,
              display: "flex",
              flexDirection: "column",
              padding: 28,
              background: "#ffffff",
              transform: "rotate(-3deg)",
              boxShadow: "0 30px 60px -20px rgba(27,30,35,0.55)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: C.yellow,
                  color: "#ffffff",
                  fontFamily: "Google Sans Flex",
                  fontSize: 24,
                  borderRadius: 999,
                }}
              >
                M
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ fontFamily: "Google Sans Flex", fontSize: 22 }}>Maya R.</div>
                <div style={{ fontSize: 17, color: C.copy }}>Just now · Google</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 4, marginTop: 18 }}>
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={30} fill={C.yellow} />
              ))}
            </div>
            <div style={{ marginTop: 14, fontSize: 22, lineHeight: 1.4, color: C.ink }}>
              Best flat white in town, and the staff remembered my name!
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 18,
                padding: "12px 14px",
                background: C.blueSoft,
                fontSize: 17,
                lineHeight: 1.4,
                color: C.copy,
              }}
            >
              Reply posted: Thanks Maya, see you tomorrow!
            </div>
          </div>
        </div>
      </div>

      {/* four-colour base bar, as in the favicon */}
      <div style={{ display: "flex", height: 14 }}>
        {[C.blue, C.red, C.yellow, C.green].map((c) => (
          <div key={c} style={{ flex: 1, background: c }} />
        ))}
      </div>
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: "Google Sans", data: regular, weight: 400, style: "normal" },
        { name: "Google Sans Flex", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
