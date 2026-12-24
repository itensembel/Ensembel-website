import { serviceGroups, site, social } from '../data/site';
import { services } from '../data/services';

// Structured data (schema.org) for search engines and AI assistants. Base.astro prints it on every page.

export const businessId = `${site.url}/#business`;

export const businessLd = {
  '@type': 'LocalBusiness',
  '@id': businessId,
  name: site.name,
  url: `${site.url}/`,
  description: site.description,
  slogan: site.tagline,
  telephone: site.phone,
  email: site.email,
  foundingDate: String(site.founded),
  logo: `${site.url}/images/ensembel-logo.png`,
  image: `${site.url}/images/og.jpg`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: 'Delhi',
    postalCode: site.address.postcode,
    addressCountry: site.address.country,
  },
  areaServed: [...['New Delhi', 'Gurugram', 'Noida', 'Greater Noida', 'Faridabad'].map((name) => ({ '@type': 'City', name })), { '@type': 'Country', name: 'India' }],
  knowsAbout: serviceGroups.flatMap((g) => g.items),
  sameAs: social.map((s) => s.href),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Event management services',
    itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${site.url}/services/${s.slug}` } })),
  },
};

export const websiteLd = { '@type': 'WebSite', '@id': `${site.url}/#website`, url: `${site.url}/`, name: site.name, inLanguage: 'en-IN', publisher: { '@id': businessId } };

/** Pass the trail after "Home", as [label, path] pairs. */
export const breadcrumbLd = (trail: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...trail].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site.url + path })),
});

export const faqLd = (faqs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
