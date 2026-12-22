import { LocaleProvider } from "./locale";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://connect.ihowlett.com";
const ogImageUrl = `${siteUrl}/share-card?v=4`;
const isPublicProduction = process.env.VERCEL_ENV === "production";
const title = "Wayne Howlett | Connect AI & Professional Profile";
const description = "Meet Wayne Howlett, explore his technical work and hiring paths, or chat with Connect AI. Résumés, multilingual access and written contact in one place.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: siteUrl + "/" },
  robots: { index: isPublicProduction, follow: isPublicProduction },
  keywords: [
    "Wayne Howlett",
    "technical support",
    "networking",
    "cybersecurity",
    "security monitoring",
    "cloud systems",
    "IT support",
    "API security",
    "iHowlett Core",
    "systems architecture",
    "applied AI integration",
    "OpenAI API",
    "web accessibility",
    "internationalization",
  ],
  authors: [{ name: "Wayne Howlett", url: "https://www.ihowlett.com" }],
  creator: "Wayne Howlett",
  icons: {
    icon: "/assets/brand/wh-app-icon.png",
    shortcut: "/assets/brand/wh-app-icon.png",
    apple: "/assets/brand/wh-app-icon.png",
  },
  openGraph: {
    type: "website",
    url: siteUrl + "/",
    locale: "en_US",
    title,
    description,
    siteName: "Wayne Howlett | Connect",
    images: [
      {
        url: ogImageUrl,
        secureUrl: ogImageUrl,
        width: 1200,
        height: 630,
        alt: "Connect with Wayne Howlett — applied AI, accessible multilingual web design, iCore and résumés",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImageUrl],
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f8f7",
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
      <body className="min-h-full bg-slate-950 text-white"><LocaleProvider>{children}</LocaleProvider></body>
    </html>
  );
}
