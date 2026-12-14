import type { Organization, WebSite, WithContext } from "schema-dts";
import { site } from "@/config/site";

/**
 * Typed JSON-LD builders (schema-dts). Render with <JsonLd data={…} />.
 * For a local business, swap Organization for the most specific type
 * (Dentist, Plumber, LegalService, LocalBusiness…) and add address, geo and openingHours.
 */
export function organizationSchema(): WithContext<Organization> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    logo: {
      "@type": "ImageObject",
      url: `${site.url}/icon-512.png`,
      width: "512",
      height: "512",
    },
    brand: { "@type": "Brand", name: site.company.brand.label, url: site.company.brand.href },
    parentOrganization: {
      "@type": "Organization",
      name: site.company.parent.label,
      url: site.company.parent.href,
    },
    ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
    ...(site.contact.email ? { email: site.contact.email } : {}),
    ...(site.socials.length ? { sameAs: site.socials.map((s) => s.href) } : {}),
  };
}

export function websiteSchema(): WithContext<WebSite> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    inLanguage: site.lang,
    publisher: { "@id": `${site.url}/#organization` },
  };
}
