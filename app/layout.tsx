import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Harshan | AI Engineer Portfolio",
  description:
    "Premium portfolio for Harshan, an ECE student, AI enthusiast, web developer, and hackathon participant from Tuticorin.",
  keywords: [
    "Harshan",
    "AI engineer portfolio",
    "web developer",
    "ECE student",
    "Sona College of Technology",
    "hackathon participant"
  ],
  authors: [{ name: "Harshan" }],
  creator: "Harshan",
  openGraph: {
    title: "Harshan | AI Engineer Portfolio",
    description:
      "Building modern AI-powered applications and solving real-world problems through technology.",
    type: "website",
    locale: "en_IN"
  }
};

export const viewport: Viewport = {
  themeColor: "#0B0F19",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} scroll-smooth`}>
      <body>{children}</body>
    </html>
  );
}
