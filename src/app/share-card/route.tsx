import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const dynamic = "force-static";

export async function GET() {
  const logo = await readFile(join(process.cwd(), "public/assets/brand/wh-mark-dark.png"));
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#12171C", color: "#FFFFFF", padding: 64, alignItems: "center", justifyContent: "space-between", borderTop: "12px solid #3DDC9C" }}>
      <div style={{ display: "flex", flexDirection: "column", width: 720, gap: 18 }}>
        <div style={{ color: "#3DDC9C", fontSize: 23, letterSpacing: 2, fontWeight: 700 }}>CONNECT.IHOWLETT.COM</div>
        <div style={{ fontSize: 60, lineHeight: 1.06, fontWeight: 700 }}>Connect with Wayne</div>
        <div style={{ fontSize: 32, fontWeight: 600, color: "#3DDC9C" }}>Built right. Secure by design.</div>
        <div style={{ fontSize: 25, lineHeight: 1.4, color: "#B4BEC8" }}>IT · Cybersecurity · Software · Applied AI</div>
        <div style={{ color: "#FFFFFF", fontSize: 24, fontWeight: 600 }}>Meet Connect AI</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 300, height: 300 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${logo.toString("base64")}`} width={280} height={229} alt="WH brand logo" />
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
