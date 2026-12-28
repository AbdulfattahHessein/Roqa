import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";

const plex = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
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
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={plex.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
