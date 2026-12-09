import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCtaBar from "@/components/MobileCtaBar";
import ClientEffects from "@/components/ClientEffects";
import JsonLd from "@/components/JsonLd";
import { businessSchema, websiteSchema } from "@/lib/schema";
import { robotsMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], weight: ["300", "500", "600", "700"], display: "swap", variable: "--font-outfit" });

// Optional. Set NEXT_PUBLIC_GA4_ID=G-XXXXXXXXXX in Vercel. Loads lazily (after the page is idle), never on first paint.
const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID;

// Site-wide defaults only. Every page exports its own title/description/canonical via buildMetadata().
export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  applicationName: site.name,
  robots: robotsMeta,
  formatDetection: { telephone: false },
  // Set NEXT_PUBLIC_GSC_VERIFICATION if you verify Search Console by meta tag (DNS verification is better).
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
};

export const viewport: Viewport = { themeColor: "#1E1E1E", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={`${inter.variable} ${outfit.variable}`} suppressHydrationWarning>
      <head>
        {/* Marks JS as available so scroll fade-ups only hide content when they can reveal it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="pb-[64px] lg:pb-0">
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCtaBar />
        <ClientEffects />
        <JsonLd data={[businessSchema(), websiteSchema()]} />
        {GA4_ID ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} strategy="lazyOnload" />
            <Script id="ga4" strategy="lazyOnload">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA4_ID}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
