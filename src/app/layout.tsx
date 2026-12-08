import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import Providers from "./providers";

const description = "Slack-ähnlicher Chat mit Channels und Direktnachrichten";

export const metadata: Metadata = {
  // Absolute URLs für og:image & Co.: Vercel setzt die Produktions-Domain
  // beim Build, lokal genügt localhost.
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"
  ),
  title: "Cryptflow",
  description,
  openGraph: {
    title: "Cryptflow",
    description,
    siteName: "Cryptflow",
    locale: "de_DE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cryptflow",
    description,
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html lang="de" suppressHydrationWarning>
      <head>
        <script
          nonce={nonce}
          // Browser lesen den nonce-Attributwert per Design nie über das DOM
          // zurück (Schutz gegen Auslesen via XSS) — dadurch weicht der vom
          // Server gerenderte Wert immer vom beim Hydrieren gelesenen
          // (leeren) Wert ab. Bekannte, folgenlose Next.js/React-Eigenheit
          // bei diesem Muster, siehe Next.js-CSP-Doku.
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `try {
  var t = localStorage.getItem('theme');
  if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
} catch (e) {}`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[var(--background)]" suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
