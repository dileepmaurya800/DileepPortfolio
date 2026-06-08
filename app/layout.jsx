import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const SITE_URL = "https://twenty1global.com";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Twenty1Global Trading LLC",
    template: "%s | Twenty1Global Trading LLC",
  },
  description:
    "A dynamic international trading company specialising in the sourcing and delivery of high-quality commodities — with reliability, precision, and strategic depth.",
  keywords: [
    "commodity trading",
    "asset investment",
    "FMCG distribution",
    "downstream oil",
    "global logistics",
    "Twenty1Global",
    "UAE trading",
    "Singapore trading",
    "oil and gas trading",
    "maritime compliance",
  ],
  authors: [{ name: "Twenty1Global Trading LLC" }],
  creator: "Twenty1Global Trading LLC",
  publisher: "Twenty1Global Trading LLC",
  applicationName: "Twenty1Global Trading LLC",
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
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Twenty1Global Trading LLC",
    description:
      "Global commodity trading and asset investment company operating across UAE, Singapore, and Switzerland.",
    url: SITE_URL,
    siteName: "Twenty1Global Trading LLC",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Twenty1Global Trading LLC",
    description:
      "Global commodity trading and asset investment company operating across UAE, Singapore, and Switzerland.",
  },
  category: "business",
};

export const viewport = {
  themeColor: "#F5F0E8",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Twenty1Global Trading LLC",
  url: SITE_URL,
  description:
    "A dynamic international trading company specialising in the sourcing and delivery of high-quality commodities — with reliability, precision, and strategic depth.",
  email: "info@twenty1global.com",
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "Marina Plaza, Suite 2902, Dubai Marina",
      addressLocality: "Dubai",
      addressCountry: "United Arab Emirates",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "Rue du Rhône 14",
      addressLocality: "Geneva",
      postalCode: "1204",
      addressCountry: "Switzerland",
    },
    {
      "@type": "PostalAddress",
      addressLocality: "Singapore",
      postalCode: "049315",
      addressCountry: "Singapore",
    },
  ],
  areaServed: ["Middle East", "Asia", "Europe", "CIS"],
  knowsAbout: ["Oil & Gas", "Industrial Goods", "Energy", "FMCG"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
