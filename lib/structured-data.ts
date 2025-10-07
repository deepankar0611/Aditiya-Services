export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Aditya Services",
    alternateName: "Aditya Solar Services",
    url: "https://adityaservices.com",
    logo: "https://adityaservices.com/logo.png",
    description:
      "Professional solar panel installation company in India providing government subsidy assistance, loans, and comprehensive solar solutions.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "123 Solar Street, Green Energy Complex",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      postalCode: "400069",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-98765-43210",
      contactType: "customer service",
      availableLanguage: ["English", "Hindi"],
      areaServed: ["Maharashtra", "Gujarat", "Rajasthan", "Karnataka", "Tamil Nadu"],
    },
    sameAs: [
      "https://www.facebook.com/adityaservices",
      "https://www.linkedin.com/company/aditya-services",
      "https://twitter.com/adityaservices",
    ],
    foundingDate: "2014",
    numberOfEmployees: "50-100",
    slogan: "Reliable Solar, Smart Savings",
    serviceArea: {
      "@type": "Country",
      name: "India",
    },
  }
}

export function generateServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Solar Panel Installation",
    description:
      "Professional solar panel installation services with government subsidy assistance and financing options.",
    provider: {
      "@type": "Organization",
      name: "Aditya Services",
    },
    serviceType: "Solar Energy Installation",
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Solar Solutions",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "On-Grid Solar System Installation",
            description: "Grid-connected solar systems with net metering capability",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Off-Grid Solar System Installation",
            description: "Independent solar systems with battery backup",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Hybrid Solar System Installation",
            description: "Combined grid-connected and battery backup systems",
          },
        },
      ],
    },
  }
}

export function generateWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Aditya Services",
    url: "https://adityaservices.com",
    description: "Professional solar panel installation with government subsidy assistance and easy financing options.",
    inLanguage: ["en-IN", "hi-IN"],
    potentialAction: {
      "@type": "SearchAction",
      target: "https://adityaservices.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  }
}

export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}
