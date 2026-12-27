import { coverages, type Coverage } from "./coverages";
import { site } from "./site";

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "InsuranceAgency",
    "@id": `${site.url}/#organization`,
    name: site.name,
    legalName: site.legalName,
    description: site.description,
    url: site.url,
    logo: absoluteUrl("/g2logo.png"),
    image: absoluteUrl("/opengraph-image"),
    telephone: "+1-909-493-3220",
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [...site.hours.days],
        opens: site.hours.opens,
        closes: site.hours.closes,
      },
    ],
    areaServed: site.serviceAreas.map((city) => ({ "@type": "City", name: city })),
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "license",
      name: `California insurance license ${site.license}`,
      recognizedBy: { "@type": "Organization", name: "California Department of Insurance" },
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Insurance coverage",
      itemListElement: coverages.map((coverage, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: coverage.name,
          url: absoluteUrl(`/coverage/${coverage.slug}`),
        },
      })),
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    description: site.description,
    inLanguage: "en-US",
    publisher: { "@id": `${site.url}/#organization` },
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

export function serviceSchema(coverage: Coverage) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(`/coverage/${coverage.slug}`)}#service`,
    name: coverage.name,
    serviceType: coverage.name,
    description: coverage.metaDescription,
    url: absoluteUrl(`/coverage/${coverage.slug}`),
    category: "Insurance",
    provider: { "@id": `${site.url}/#organization` },
    areaServed: site.serviceAreas.map((city) => ({ "@type": "City", name: city })),
  };
}
