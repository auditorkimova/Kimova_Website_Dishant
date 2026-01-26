import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ScrollToTop } from "@/components/ui/ScrollToTop/ScrollToTop";
import { CookieConsent } from "@/components/ui/CookieConsent/CookieConsent";
import { GoogleAnalytics } from "@/components/Analytics/GoogleAnalytics";
import { BingAnalytics } from "@/components/Analytics/BingAnalytics";
import { cookies } from "next/headers";
import { ThemeProvider, type ColorScheme, type ThemeMode } from "@/components/providers/ThemeContext";
import { site, company, seo } from "@/config/env";
import { MouseGradient } from "@/components/ui/MouseGradient";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { FramerProvider } from "@/components/providers/FramerProvider";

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

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const theme = (cookieStore.get('kimova-theme')?.value as ColorScheme) || 'blue';
  const mode = (cookieStore.get('kimova-mode')?.value as ThemeMode) || 'dark';

  return (
    <html lang="en" suppressHydrationWarning {...(mode === 'light' ? { 'data-theme': 'light' } : {})}>
      <head>
        {/* Server-side theme injection to prevent FOUC */}
        <link
          rel="stylesheet"
          href={`/styles/themes/${theme}.css`}
          data-theme-css={theme}
        />
      </head>
      <body className={inter.className}>
        <ThemeProvider initialTheme={theme} initialMode={mode}>
          <FramerProvider>
            <MouseGradient />
            <SmoothScroll>{children}</SmoothScroll>
            <ScrollToTop />
            <CookieConsent />
            <GoogleAnalytics />
            <BingAnalytics />
          </FramerProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

