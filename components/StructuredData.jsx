export default function StructuredData() {
  const organizationData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Essenco Limited",
    url: "https://essenco.uk",
    logo: "https://essenco.uk/logo.png",
    description:
      "International engineering products trading and services. Your trusted partner for precision, quality, and reliability.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "52 Shillingford Road",
      addressLocality: "Manchester",
      addressRegion: "England",
      postalCode: "M18 7TS",
      addressCountry: "GB",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+44-7818-177718",
      contactType: "customer service",
      email: "info@essenco.uk",
      availableLanguage: ["English"],
    },
    sameAs: [],
    areaServed: {
      "@type": "Place",
      name: "Worldwide",
    },
    foundingDate: "2005",
    numberOfEmployees: {
      "@type": "QuantitativeValue",
      minValue: 10,
      maxValue: 50,
    },
  };

  const localBusinessData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://essenco.uk/#business",
    name: "Essenco Limited",
    image: "https://essenco.uk/logo.png",
    url: "https://essenco.uk",
    telephone: "+44-7818-177718",
    email: "info@essenco.uk",
    address: {
      "@type": "PostalAddress",
      streetAddress: "52 Shillingford Road",
      addressLocality: "Manchester",
      addressRegion: "England",
      postalCode: "M18 7TS",
      addressCountry: "GB",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 53.4534,
      longitude: -2.1744,
    },
    priceRange: "$$",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
  };

  const websiteData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Essenco Limited",
    url: "https://essenco.uk",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://essenco.uk/?s={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  const servicesData = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Engineering Products Trading & Services",
    provider: {
      "@type": "Organization",
      name: "Essenco Limited",
    },
    areaServed: {
      "@type": "Place",
      name: "Worldwide",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Engineering Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Product Sourcing & Procurement",
            description:
              "Global sourcing of engineering products from certified manufacturers",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Technical Consulting",
            description:
              "Expert guidance on product selection and technical specifications",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Supply Chain Management",
            description:
              "End-to-end logistics and supply chain optimization",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Quality Assurance",
            description:
              "Rigorous quality control and inspection services",
          },
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesData) }}
      />
    </>
  );
}
