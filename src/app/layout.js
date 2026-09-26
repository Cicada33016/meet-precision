import './globals.css';

const siteUrl = 'https://meetprecision.com';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Meet Precision Engineering | CNC & VMC Precision Machining',
    template: '%s | Meet Precision Engineering',
  },
  description:
    'Meet Precision Engineering Works: Specialist CNC & VMC precision machining for manifolds, valves & hydraulic parts. High-precision engineering in Thane, Maharashtra.',
  keywords: [
    'Meet Precision Engineering',
    'CNC machining Thane',
    'VMC machining Maharashtra',
    'precision engineering India',
    'hydraulic manifolds manufacturing',
    'precision machined components',
    'valve components machining',
    'custom precision tooling',
    '5-axis CNC machining',
    'industrial machining services',
  ],
  authors: [{ name: 'Meet Precision Engineering Works (I) Pvt. Ltd.' }],
  creator: 'Meet Precision Engineering Works (I) Pvt. Ltd.',
  publisher: 'Meet Precision Engineering Works (I) Pvt. Ltd.',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: 'https://meetprecision.com',
  },
  openGraph: {
    title: 'Meet Precision Engineering | CNC & VMC Precision Machining',
    description:
      'Specialist CNC & VMC precision machining for manifolds, valves & hydraulic parts. High-precision engineering in Thane, Maharashtra.',
    url: siteUrl,
    type: 'website',
    locale: 'en_IN',
    siteName: 'Meet Precision Engineering Works',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Meet Precision Engineering Works - CNC & VMC Precision Machining Facility',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Meet Precision Engineering | CNC & VMC Precision Machining',
    description:
      'Specialist CNC & VMC precision machining for manifolds, valves & hydraulic parts. High-precision engineering in Thane, Maharashtra.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  other: {
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1A1A1A',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'Meet Precision Engineering Works (I) Pvt. Ltd.',
      legalName: 'Meet Precision Engineering Works (I) Pvt. Ltd.',
      alternateName: 'Meet Precision',
      url: siteUrl,
      logo: `${siteUrl}/og-image.jpg`,
      description:
        'Specialist in CNC & VMC precision machining of hydraulic components, valve components, manifolds, filter parts, and high-tolerance engineering components.',
      foundingDate: '2011',
      founder: {
        '@type': 'Person',
        name: 'Mr. Paresh M. Jani',
        jobTitle: 'Director',
      },
      taxID: '27AAHCM2842C1ZP',
      telephone: '+91-9930041777',
      email: 'meet.precision@gmail.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress:
          'Survey No.2/3/21, Unit No-47, Ground Floor, Sector II A, Vashare Village, Renaissance Infrastructure Industrial Park',
        addressLocality: 'Tal. Bhiwandi, Dist. Thane',
        addressRegion: 'Maharashtra',
        postalCode: '421302',
        addressCountry: 'IN',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+91-9930041777',
        contactType: 'sales & engineering inquiry',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi', 'Gujarati', 'Marathi'],
      },
    },
    {
      '@type': ['LocalBusiness', 'ManufacturingBusiness'],
      '@id': `${siteUrl}/#manufacturing`,
      name: 'Meet Precision Engineering Works',
      parentOrganization: {
        '@id': `${siteUrl}/#organization`,
      },
      url: siteUrl,
      image: `${siteUrl}/og-image.jpg`,
      telephone: '+91-9930041777',
      email: 'meet.precision@gmail.com',
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress:
          'Survey No.2/3/21, Unit No-47, Ground Floor, Sector II A, Vashare Village, Renaissance Infrastructure Industrial Park',
        addressLocality: 'Tal. Bhiwandi, Dist. Thane',
        addressRegion: 'Maharashtra',
        postalCode: '421302',
        addressCountry: 'IN',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Precision Machining Services & Component Manufacturing',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'CNC Machining',
              description:
                'Multi-axis precision CNC turning and milling with micron-grade repeatable tolerances (down to ±0.003 mm).',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'VMC Machining',
              description:
                'Vertical machining centers for complex geometric profiles, manifolds, and valve bodies.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Custom Precision Tooling & Assemblies',
              description:
                'Bespoke fixtures, specialty tooling, jigs, and precision mechanical assembly manufacturing.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Hydraulic Manifold Machining',
              description:
                'Cross-drilled galleries, 350-bar rated high-pressure hydraulic manifold blocks with micron-precision flatness.',
            },
          },
        ],
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Meet Precision Engineering Works',
      description:
        'High-precision CNC & VMC machining for complex industrial components, hydraulic manifolds, valves, and precision parts.',
      publisher: {
        '@id': `${siteUrl}/#organization`,
      },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'WebPage',
      '@id': `${siteUrl}/#webpage`,
      url: siteUrl,
      name: 'Meet Precision Engineering | CNC & VMC Precision Machining',
      description:
        'Meet Precision Engineering Works: Specialist CNC & VMC precision machining for manifolds, valves & hydraulic parts in Thane, Maharashtra.',
      isPartOf: {
        '@id': `${siteUrl}/#website`,
      },
      about: {
        '@id': `${siteUrl}/#organization`,
      },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${siteUrl}/#breadcrumbs`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: siteUrl,
        },
      ],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                if (typeof window === 'undefined') return;
                try {
                  if ('scrollRestoration' in history) {
                    history.scrollRestoration = 'manual';
                  }
                  window.scrollTo(0, 0);
                  window.addEventListener('beforeunload', function() {
                    window.scrollTo(0, 0);
                  });
                  window.addEventListener('pageshow', function() {
                    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
                    window.scrollTo(0, 0);
                  });
                  document.addEventListener('DOMContentLoaded', function() {
                    window.scrollTo(0, 0);
                  });
                } catch (e) {}
              })();
            `,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
