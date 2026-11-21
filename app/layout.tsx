import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap"
});

const siteDescription =
  "Portfolio of Gabriel Thayil — computer science student building AI-powered applications, scalable software systems, and full-stack tools. Seeking software engineering opportunities.";

export const metadata: Metadata = {
  metadataBase: new URL("https://gabriel.work.lacouronneindia.com"),
  title: "Gabriel Thayil — CS Student | Full-Stack & AI Systems",
  description: siteDescription,
  openGraph: {
    type: "website",
    siteName: "Gabriel Thayil",
    title: "Gabriel Thayil — CS Student | Full-Stack & AI Systems",
    description: siteDescription,
    url: "/"
  },
  twitter: { card: "summary_large_image" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
