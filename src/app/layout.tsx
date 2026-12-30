import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";

const plex = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plex",
  display: "swap",
});

// The share preview must point at the real domain. A build without
// NEXT_PUBLIC_SITE_URL used to fall back to localhost, so every WhatsApp or
// Facebook preview of a product link carried an unreachable image.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://roqa.flyasp.net";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Roqa | روقا — عناية ومكياج",
    template: "%s | Roqa",
  },
  description:
    "روقا: متجر مستحضرات تجميل وعناية بالبشرة والشعر. منتجات مختارة، أسعار واضحة، والدفع عند الاستلام أو عبر المحافظ الإلكترونية وإنستاباي.",
  openGraph: {
    title: "Roqa | روقا",
    description: "متجر مستحضرات تجميل وعناية بالبشرة والشعر.",
    type: "website",
    siteName: "Roqa | روقا",
    locale: "ar_EG",
    url: "/",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Roqa | روقا — عناية ومكياج",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Roqa | روقا",
    description: "متجر مستحضرات تجميل وعناية بالبشرة والشعر.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={plex.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
