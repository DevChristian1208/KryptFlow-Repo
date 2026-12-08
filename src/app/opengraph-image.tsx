import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Cryptflow – Slack-ähnlicher Chat mit Channels und Direktnachrichten";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Vorschaubild für geteilte Links (LinkedIn, Mail, Messenger). Wird beim
// Build einmal statisch erzeugt.
export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/Logo.svg"));
  const logoSrc = `data:image/svg+xml;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 96px",
          background: "linear-gradient(135deg, #0b1220 0%, #0d2547 100%)",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          <img src={logoSrc} width={128} height={128} alt="" />
          <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: -2 }}>Cryptflow</div>
        </div>
        <div style={{ marginTop: 44, fontSize: 42, color: "#c7d2e4" }}>
          Slack-ähnlicher Chat mit Channels und Direktnachrichten
        </div>
        <div
          style={{
            marginTop: 40,
            display: "flex",
            alignSelf: "flex-start",
            padding: "14px 28px",
            borderRadius: 999,
            background: "rgba(10, 132, 255, 0.18)",
            color: "#7cc0ff",
            fontSize: 32,
          }}
        >
          Ende-zu-Ende-verschlüsselt · AES-256-GCM
        </div>
      </div>
    ),
    size
  );
}
