import type { Metadata } from "next";
import { Geist, Geist_Mono, Martian_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Display font carried over from the original simple-porto site.
const martianMono = Martian_Mono({
  variable: "--font-martian-mono",
  subsets: ["latin"],
});

const description =
  "Backend-focused full-stack developer working with Go, Node.js, TypeScript and PostgreSQL.";

// Used to build absolute URLs for the Open Graph image. Set NEXT_PUBLIC_SITE_URL
// for a custom domain; on Vercel the production URL is picked up automatically.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "M. Arif Alfarizy — Full-Stack Developer",
  description,
  openGraph: {
    title: "M. Arif Alfarizy — Full-Stack Developer",
    description,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${martianMono.variable} antialiased`}
    >
      <body className="min-h-dvh overflow-x-clip font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
