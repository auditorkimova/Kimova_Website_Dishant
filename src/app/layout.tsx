import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/Ui/SmoothScroll";
import { MouseGradient } from "@/components/Ui/MouseGradient";
import { ScrollToTop } from "@/components/Ui/ScrollToTop/ScrollToTop";
import { CookieConsent } from "@/components/Ui/CookieConsent/CookieConsent";
import { GoogleAnalytics } from "@/components/Analytics/GoogleAnalytics";
import { BingAnalytics } from "@/components/Analytics/BingAnalytics";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AuditFirm | Leading Financial Auditing Services",
  description:
    "Expert financial auditing, tax consulting, and risk advisory services.",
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
