import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { MouseGradient } from "@/components/ui/MouseGradient";
import { ScrollToTop } from "@/components/ui/ScrollToTop/ScrollToTop";
import { CookieConsent } from "@/components/ui/CookieConsent/CookieConsent";
import { GoogleAnalytics } from "@/components/Analytics/GoogleAnalytics";
import { BingAnalytics } from "@/components/Analytics/BingAnalytics";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://kimova.ai"),
  title: "Kimova AI | Leading AI Financial Auditing & Risk Advisory",
  description:
    "Expert financial auditing, tax consulting, and risk advisory services powered by intelligent AI infrastructure. Ensure compliance and security in the AI era.",
  keywords: ["AI Audit", "Financial Auditing", "ISO 42001", "AI Compliance", "Risk Advisory"],
  authors: [{ name: "Kimova AI Team" }],
  creator: "Kimova AI",
  publisher: "Kimova AI",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kimova.ai",
    title: "Kimova AI | Leading AI Financial Auditing",
    description: "Expert AI-powered financial auditing and compliance services.",
    siteName: "Kimova AI",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Kimova AI Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kimova AI | AI Financial Auditing",
    description: "Expert AI-powered financial auditing and compliance services.",
    images: ["/images/og-image.png"],
    creator: "@kimova_ai",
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
