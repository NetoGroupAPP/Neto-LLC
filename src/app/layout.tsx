import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/animation/MotionProvider";
import { Experience } from "@/components/animation/Experience";
import { company } from "@/data/company";
import { pageMetadata } from "@/lib/metadata";
import "./globals.css";
const heading = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});
const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
const mono = IBM_Plex_Mono({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  ...pageMetadata(
    "Neto LLC | Technology, Creativity & Digital Innovation",
    "/",
  ),
};
export const viewport: Viewport = {
  themeColor: "#090909",
  colorScheme: "dark",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${heading.variable} ${body.variable} ${mono.variable}`}
    >
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Navbar />
        <MotionProvider>{children}</MotionProvider>
        <Footer />
        <Experience />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: company.name,
              url: company.url,
              "@id": company.url + "/#organization",
              description: company.description,
              slogan: "One Vision. Infinite Possibilities.",
            }),
          }}
        />
      </body>
    </html>
  );
}
