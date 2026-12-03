import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const dynamic = "force-static";

export async function GET() {
  const logo = await readFile(join(process.cwd(), "public/wh-logo.png"));
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#eaf5f7", color: "#102c40", padding: 64, alignItems: "center", justifyContent: "space-between", borderTop: "12px solid #0d9488" }}>
      <div style={{ display: "flex", flexDirection: "column", width: 630, gap: 22 }}>
        <div style={{ color: "#087d80", fontSize: 25, letterSpacing: 3, fontWeight: 700 }}>CONNECT.IHOWLETT.COM</div>
        <div style={{ fontSize: 64, lineHeight: 1.1, fontWeight: 700 }}>Connect with Wayne</div>
        <div style={{ fontSize: 33, fontWeight: 600, color: "#176b83" }}>Meet Connect AI</div>
        <div style={{ fontSize: 25, lineHeight: 1.4 }}>Explore IT support, cybersecurity, software development and technical projects.</div>
        <div style={{ color: "#0d766e", fontSize: 23, fontWeight: 600 }}>Chat · Review résumé · Explore portfolio · Get in touch</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", background: "#fff", borderRadius: 28, width: 420, height: 330 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${logo.toString("base64")}`} width={400} height={267} alt="WH brand logo" />
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
