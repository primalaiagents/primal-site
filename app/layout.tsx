import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/copy";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: "%s — PRIMAL",
  },
  description: SITE.description,
  keywords: [
    "ai agents",
    "agent reliability",
    "agent observability",
    "a2a",
    "mcp",
    "primal",
    "python ai library",
    "agent orchestration",
    "agent routing",
  ],
  authors: [{ name: "Kunal Chetri" }],
  creator: "Kunal Chetri",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    title: SITE.ogTitle,
    description: SITE.description,
    siteName: "PRIMAL",
    images: [
      {
        url: SITE.ogImage,
        width: 1200,
        height: 630,
        alt: "PRIMAL — reliability and interoperability layer for AI agents",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.ogTitle,
    description: SITE.description,
    images: [SITE.ogImage],
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  alternates: {
    canonical: SITE.url,
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0B",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-fg">{children}</body>
    </html>
  );
}
