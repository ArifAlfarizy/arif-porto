import type { Metadata, Viewport } from "next";
import { Host_Grotesk, JetBrains_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const host = Host_Grotesk({
  variable: "--font-host",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const title = "M. Arif Alfarizy: backend-first full-stack developer";
const description =
  "Informatics student at UPN Veteran Jakarta and full-stack intern at qbit, building REST APIs with Go, Node.js, TypeScript and PostgreSQL.";

// Used to build absolute URLs for the Open Graph image. Set NEXT_PUBLIC_SITE_URL
// for a custom domain; on Vercel the production URL is picked up automatically.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#07090f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${host.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="overflow-x-clip font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
