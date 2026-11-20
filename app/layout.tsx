import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Allura, Inter, Outfit } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCtaBar from "@/components/MobileCtaBar";
import ClientEffects from "@/components/ClientEffects";
import JsonLd from "@/components/JsonLd";
import { businessSchema } from "@/lib/schema";
import { robotsMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], weight: ["300", "500", "600", "700"], display: "swap", variable: "--font-outfit" });
// Script accent: used ONLY for the homepage hero line, so it is not preloaded on every page.
const allura = Allura({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-allura", preload: false });

// ADD GA4 ID (NEXT_PUBLIC_GA4_ID=G-XXXXXXXXXX)
const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Kitchen Renovations Calgary | Calgary Kitchen Remodeling", template: `%s | ${site.name}` },
  description:
    "Kitchen renovations and remodeling in Calgary: cabinets, countertops, backsplashes and full remodels. Request your free, no-obligation estimate today.",
  applicationName: site.name,
  robots: robotsMeta,
  formatDetection: { telephone: false },
  openGraph: { siteName: site.name, locale: "en_CA", type: "website", images: [{ url: "/og/default.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
  // ADD GSC VERIFICATION TOKEN (NEXT_PUBLIC_GSC_VERIFICATION). Renders <meta name="google-site-verification">.
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#1E1E1E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={`${inter.variable} ${outfit.variable} ${allura.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks JS as available so scroll fade-ups only hide content when they can reveal it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="pb-[60px] lg:pb-0">
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCtaBar />
        <ClientEffects />
        <JsonLd data={businessSchema()} />
        <Analytics />
        <SpeedInsights />
        {GA4_ID ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA4_ID}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
