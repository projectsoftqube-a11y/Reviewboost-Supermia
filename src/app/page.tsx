import type { FAQPage, WithContext, SoftwareApplication, WebPage } from "schema-dts";
import { JsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/metadata";
import { ogAlt } from "@/lib/og";
import { LogoLoader } from "@/components/motion/logo-loader";
import { Entry } from "@/components/motion/entry";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { PrintStudio } from "@/components/home/print-studio";
import { Dashboard } from "@/components/home/dashboard";
import { ReplyProtect } from "@/components/home/reply-protect";
import { Competitors } from "@/components/home/competitors";
import { Pricing } from "@/components/home/pricing";
import { Faq } from "@/components/home/faq";
import { FinalCta } from "@/components/home/final-cta";
import { faq } from "@/content/faq";
import { hero } from "@/content/home";
import { planCurrency, planPrices, type PlanName } from "@/content/plans";
import { site } from "@/config/site";

export const metadata = pageMetadata({
  title: site.title,
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

const ogImage = `${site.url}/opengraph-image`;

const pageSchema: WithContext<WebPage> = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${site.url}/#webpage`,
  url: site.url,
  name: site.title,
  description: site.description,
  inLanguage: site.lang,
  isPartOf: { "@id": `${site.url}/#website` },
  about: { "@id": `${site.url}/#app` },
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: ogImage,
    width: "1200",
    height: "630",
    caption: ogAlt,
  },
};

/* One Offer per plan, billed monthly; prices come from the same source as the pricing cards. */
const offers = (Object.entries(planPrices) as [PlanName, number][]).map(([name, price]) => ({
  "@type": "Offer" as const,
  name: `${site.name} ${name}`,
  price: String(price),
  priceCurrency: planCurrency,
  url: `${site.url}/#pricing`,
  priceSpecification: {
    "@type": "UnitPriceSpecification" as const,
    price: String(price),
    priceCurrency: planCurrency,
    unitCode: "MON",
    billingDuration: "P1M",
  },
}));

const appSchema: WithContext<SoftwareApplication> = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${site.url}/#app`,
  name: site.name,
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Online review management",
  operatingSystem: "Web",
  description: hero.lead,
  url: site.url,
  image: ogImage,
  publisher: { "@id": `${site.url}/#organization` },
  offers,
  featureList: [
    "Branded QR codes and print templates",
    "Private feedback from unhappy customers",
    "Google review sync",
    "AI review replies",
    "Multi-location dashboard",
    "Review Removal Center",
  ],
};

const faqSchema: WithContext<FAQPage> = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function HomePage() {
  return (
    <>
      <LogoLoader />
      <Hero />
      <Entry>
        <HowItWorks />
        <PrintStudio />
        <Dashboard />
        <ReplyProtect />
        <Competitors />
        <Pricing />
        <Faq />
        <FinalCta />
      </Entry>
      <JsonLd data={[pageSchema, appSchema, faqSchema]} />
    </>
  );
}
