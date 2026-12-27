import { AREAS, BRAND, EVENTS, SERVICES } from "../../lib/siteContent";

const NAME = `${BRAND.eyebrow} ${BRAND.name}`;
const ID = `${BRAND.url}/#business`;

// Tells search engines who this is, what they do and where. Only facts that are
// also visible on the page belong here.
const data = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${BRAND.url}/#website`,
      url: `${BRAND.url}/`,
      name: NAME,
      inLanguage: "en-US",
      publisher: { "@id": ID },
    },
    {
      "@type": "ProfessionalService",
      "@id": ID,
      name: NAME,
      url: `${BRAND.url}/`,
      description: BRAND.description,
      image: `${BRAND.url}/opengraph-image.jpg`,
      logo: `${BRAND.url}/apple-icon.png`,
      email: BRAND.email,
      founder: { "@type": "Person", name: "JJ", jobTitle: "Founder and creative director" },
      sameAs: [BRAND.instagram, BRAND.tiktok],
      areaServed: AREAS.map(({ type, name }) => ({ "@type": type, name })),
      knowsAbout: EVENTS.map(({ single }) => `${single} content creation`),
      makesOffer: SERVICES.map(({ title, body }) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: title, description: body },
      })),
    },
  ],
};

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
