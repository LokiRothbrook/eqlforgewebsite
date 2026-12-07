import type { Metadata, Viewport } from "next";
import { Alegreya_Sans, Cinzel, Cinzel_Decorative } from "next/font/google";
import "./globals.css";

const display = Cinzel({ variable: "--font-display", subsets: ["latin"], weight: ["500", "700", "900"] });
const deco = Cinzel_Decorative({ variable: "--font-deco", subsets: ["latin"], weight: ["700", "900"] });
const body = Alegreya_Sans({ variable: "--font-body", subsets: ["latin"], weight: ["400", "500", "700"] });

const description =
  "Build your own EverQuest Legends UI from the game files already on your computer. Neon, fantasy and classic looks, your own colors, all your bags in one window and much more. Free, no art editing, no XML.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://lokirothbrook.github.io/eqlforgewebsite"),
  title: "EQL Forge: forge your own EverQuest Legends UI",
  description,
  applicationName: "EQL Forge",
  keywords: ["EverQuest Legends", "EQL", "UI", "skin", "EverQuest UI", "UI builder", "EQL Forge"],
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
