import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "next-themes";
import { AppearanceProvider } from "@/components/site/Appearance";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageTransition } from "@/components/site/PageTransition";
import { SITE_URL } from "@/lib/seo";
import "./fonts.css";
import "./globals.css";
import "./playbooks.css";
import "./publication.css";
import "./monochrome.css";
import "./paths.css";
import "./home-motion.css";
import "./editorial.css";

// The library still offers Geist. Load its two files only on pages using them.
const GeistSans = localFont({
  src: "../../node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  preload: false,
});
const GeistMono = localFont({
  src: "../../node_modules/geist/dist/fonts/geist-mono/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  adjustFontFallback: false,
  preload: false,
});

const title = "Cristian Sanchez-Aguilera | Tech sales, Outflow and Northmark";
const description =
  "I got into tech sales at 19 without a degree. Here’s why I’m building Northmark to help people get hired, learn to close deals and start businesses of their own.";
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: SITE_URL, siteName: "Cristian Sanchez-Aguilera" },
  twitter: { card: "summary", title, description, creator: "@CristianXIV" },
};
export const viewport: Viewport = { themeColor: "#F6F3EC", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      data-font="inter"
      data-size="regular"
      data-width="narrow"
      suppressHydrationWarning
      className={GeistSans.variable + " " + GeistMono.variable}
    >
      <head>
        {["400Regular", "700Bold"].map((face) => (
          <link
            key={face}
            rel="preload"
            href={"/monochrome/Inter-" + face + ".woff"}
            as="font"
            type="font/woff"
            crossOrigin="anonymous"
          />
        ))}
      </head>
      <body id="top">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <AppearanceProvider>
            <Header />
            <PageTransition>{children}</PageTransition>
            <Footer />
          </AppearanceProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
