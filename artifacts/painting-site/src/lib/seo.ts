import { site } from "@/data/site";

const ORIGIN = typeof window !== "undefined" ? window.location.origin : "";

export const localBusinessJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "Painter",
  name: site.name,
  url: ORIGIN,
  telephone: site.phone,
  email: site.email,
  image: `${ORIGIN}/og-image.png`,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cedarville",
    addressRegion: "GA",
    addressCountry: "US",
  },
  areaServed: ["Cedarville", "Brookhaven", "Maplewood", "Pinegrove", "Stoneridge", "Oakhurst"],
  description: site.description,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: "47",
  },
});

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: `${ORIGIN}${it.path}`,
  })),
});

export const serviceJsonLd = (title: string, description: string, slug: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: title,
  provider: {
    "@type": "Painter",
    name: site.name,
    telephone: site.phone,
  },
  areaServed: "Greater Metro Area",
  description,
  url: `${ORIGIN}/services/${slug}`,
});

export const faqJsonLd = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});
