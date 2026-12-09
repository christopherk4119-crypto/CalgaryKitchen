import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { markPaths } from "@/components/LogoMark";
import { site } from "./site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

function Mark({ size, stroke = "#FAF8F5", roof = "#B8904F" }: { size: number; stroke?: string; roof?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={markPaths.roof} stroke={roof} strokeWidth={2.6} />
      <path d={markPaths.chimney} stroke={roof} strokeWidth={2} />
      <path d={markPaths.walls} stroke={stroke} strokeWidth={1.8} />
      <path d={markPaths.uppers.join(" ")} stroke={stroke} strokeWidth={1.5} />
      <path d={markPaths.counter} stroke={roof} strokeWidth={1.8} />
      <path d={markPaths.lowers} stroke={stroke} strokeWidth={1.5} />
    </svg>
  );
}

export { Mark as OgMark };

/** Per-page Open Graph image: brand colours, page title, small logo mark. */
export function renderOg({ title, eyebrow }: { title: string; eyebrow: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#1E1E1E",
          padding: "64px 72px",
          color: "#FAF8F5",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", right: -120, top: -120, width: 460, height: 460, borderRadius: 9999, border: "2px solid rgba(184,144,79,0.35)", display: "flex" }} />
        <div style={{ position: "absolute", right: -40, top: -40, width: 280, height: 280, borderRadius: 9999, border: "2px solid rgba(184,144,79,0.2)", display: "flex" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Mark size={76} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: 3 }}>CALGARY</div>
            <div style={{ fontSize: 16, letterSpacing: 7, color: "#B8904F" }}>KITCHEN REMODELING</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 22, letterSpacing: 6, color: "#B8904F", textTransform: "uppercase" }}>{eyebrow}</div>
          <div style={{ marginTop: 20, fontSize: title.length > 48 ? 58 : 68, lineHeight: 1.08, fontWeight: 700, maxWidth: 1000 }}>{title}</div>
          <div style={{ marginTop: 34, width: 90, height: 3, background: "#B8904F", display: "flex" }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "rgba(250,248,245,0.7)" }}>
          <div style={{ display: "flex" }}>{site.domain.replace("https://", "")}</div>
          <div style={{ display: "flex" }}>{`A division of ${site.relatedBusiness.name}`}</div>
        </div>
      </div>
    ),
    ogSize,
  );
}

/** Default OG image: the full PNG logo on a warm white card. */
export async function renderDefaultOg() {
  // REPLACE WITH VECTOR/TRANSPARENT LOGO WHEN AVAILABLE
  const logo = await readFile(join(process.cwd(), "public/images/logo-full.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#FAF8F5", position: "relative" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 14, background: "#B8904F", display: "flex" }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={860} height={542} alt="" style={{ objectFit: "contain" }} />
      </div>
    ),
    ogSize,
  );
}
