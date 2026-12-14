import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartToast } from "@/components/layout/Toast";
import { CartProvider } from "@/lib/cart";
import { AuthProvider } from "@/lib/auth/AuthProvider";
import { site, siteUrl } from "@/config/site";

const barlow = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700", "800"], style: ["normal", "italic"], variable: "--font-barlow" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/favicon.svg`, apple: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/apple-touch-icon.png` },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: [{ url: "og-image.jpg", width: 1200, height: 630, alt: "Iron Harbor Fitness: Built for strength. Designed for you." }],
  },
  twitter: { card: "summary_large_image", images: ["og-image.jpg"] },
};

export const viewport = { themeColor: "#0b1728" };

/** Structured data limited to confirmed facts (no address, hours or ratings until provided). */
const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthClub",
  name: site.name,
  url: siteUrl,
  logo: new URL("images/logo-full.svg", siteUrl).toString(),
  image: new URL("og-image.jpg", siteUrl).toString(),
  description: site.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${barlow.variable} ${inter.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <AuthProvider>
          <CartProvider>
            <Navbar />
            <main id="main">{children}</main>
            <Footer />
            <CartToast />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
