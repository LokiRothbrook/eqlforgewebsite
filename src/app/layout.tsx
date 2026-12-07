import type { Metadata, Viewport } from "next";
import { Alegreya_Sans, Cinzel, Cinzel_Decorative } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const display = Cinzel({ variable: "--font-display", subsets: ["latin"], weight: ["500", "700", "900"] });
const deco = Cinzel_Decorative({ variable: "--font-deco", subsets: ["latin"], weight: ["700", "900"] });
const body = Alegreya_Sans({ variable: "--font-body", subsets: ["latin"], weight: ["400", "500", "700"] });

const description =
  "Make your own custom UI for EverQuest Legends in a few clicks. Pick a look, choose your colors and press Build. Free for Windows, Linux and Mac.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || SITE_URL),
  title: "EQL Forge: make your own EverQuest Legends UI",
  alternates: { canonical: "/" },
  verification: { google: "eTM1qNsVSHL7jJBXe8LNCHltFZnZbBzMh2KfOhmiXFU" },
  description,
  applicationName: "EQL Forge",
  keywords: ["EverQuest Legends", "EQL", "EverQuest UI", "EverQuest Legends UI", "custom UI", "UI skin", "EQL Forge"],
  authors: [{ name: "Loki Rothbrook" }],
  openGraph: {
    title: "EQL Forge",
    description,
    type: "website",
    images: [{ url: "img/og.jpg", width: 1200, height: 630, alt: "Looks made with EQL Forge" }],
  },
  twitter: { card: "summary_large_image", title: "EQL Forge", description, images: ["img/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#0a0806" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${deco.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
