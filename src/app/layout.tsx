import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { MouseGradient } from "@/components/ui/MouseGradient";
import { ScrollToTop } from "@/components/ui/ScrollToTop/ScrollToTop";
import { CookieConsent } from "@/components/ui/CookieConsent/CookieConsent";
import { GoogleAnalytics } from "@/components/Analytics/GoogleAnalytics";
import { BingAnalytics } from "@/components/Analytics/BingAnalytics";
import { site, company, seo } from "@/config/env";

const inter = Inter({
  subsets: ["latin"],
  display: 'swap',
  preload: true,
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  keywords: seo.keywords.split(", "),
  authors: [{ name: `${company.name} Team` }],
  creator: company.name,
  publisher: company.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    title: site.title,
    description: company.description,
    siteName: company.name,
    images: [
      {
        url: seo.ogImagePath,
        width: 1200,
        height: 630,
        alt: `${company.name} Platform`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: company.description,
    images: [seo.ogImagePath],
    creator: seo.twitterHandle,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/images/favicon.ico" },
      { url: "/images/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/images/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/images/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/images/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <MouseGradient />
        <SmoothScroll>{children}</SmoothScroll>
        <ScrollToTop />
        <CookieConsent />
        <GoogleAnalytics />
        <BingAnalytics />
      </body>
    </html>
  );
}
