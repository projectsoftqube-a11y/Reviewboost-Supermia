import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Providers } from "@/components/providers/providers";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SkipLink } from "@/components/layout/skip-link";
import { PauseOffscreen } from "@/components/motion/pause-offscreen";
import { JsonLd } from "@/components/seo/json-ld";
import { site } from "@/config/site";
import { fontVariables } from "@/lib/fonts";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  creator: site.company.parent.label,
  publisher: site.company.parent.label,
  category: "business",
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: site.locale,
    url: "/",
    title: site.title,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  alternates: { canonical: "/" },
  /* allow large image previews and full snippets in Google Search and Discover */
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={site.lang} className={fontVariables} suppressHydrationWarning>
      <body>
        {/* intro plays once per tab: mark repeat views before first paint so the loader never flashes */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{sessionStorage.getItem("ra-intro")&&(document.documentElement.dataset.intro="seen")}catch(e){}`,
          }}
        />
        <SkipLink />
        <Providers>
          <Header />
          <main id="main" className="overflow-x-clip">
            {children}
          </main>
          <Footer />
          <PauseOffscreen />
        </Providers>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        {/* SuperMIA widget embed: bot code set first, builder.js fetched at browser idle (never blocks LCP) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.botCode=${JSON.stringify(site.chatWidget.botCode)};`,
          }}
        />
        <Script
          src={site.chatWidget.src}
          data-bot-code={site.chatWidget.botCode}
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
