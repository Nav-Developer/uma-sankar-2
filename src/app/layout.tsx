import type { Metadata } from "next";
import { Bodoni_Moda, Montserrat } from "next/font/google";
import ThemeRegistry from "@/theme/ThemeRegistry";
import { ThemePolarityProvider } from "@/components/ThemePolarityProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/data/site";
import { getSiteUrl } from "@/lib/siteUrl";
import "./globals.css";

const bodoni = Bodoni_Moda({ subsets: ["latin"], variable: "--font-bodoni" });
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const SITE_URL = getSiteUrl();
const SHARE_IMAGE = "/images/og-image.jpg";
const SHARE_IMAGE_URL = `${SITE_URL}${SHARE_IMAGE}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: siteConfig.brand.metaTitle,
    template: `%s | ${siteConfig.brand.wordmark}`,
  },
  description: siteConfig.brand.metaDescription,
  keywords: [
    "Umasankar S",
    "Crypto Strategist",
    "Crypto Mentor",
    "Madurai Crypto Speaker",
    "Bitcoin Education Tamil",
    "Altcoins",
    "Beldex",
    "Digital Business Mentorship",
    "1:1 Crypto Session",
    "India UAE Sri Lanka Malaysia",
    "Finance",
  ],
  authors: [{ name: siteConfig.brand.fullName, url: SITE_URL }],
  creator: siteConfig.brand.fullName,
  publisher: siteConfig.brand.fullName,
  alternates: {
    canonical: "/",
  },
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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [{ url: "/icon.png" }],
    shortcut: ["/favicon.ico"],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: siteConfig.brand.wordmark,
    title: siteConfig.brand.metaTitle,
    description: siteConfig.brand.metaDescription,
    images: [
      {
        url: SHARE_IMAGE_URL,
        secureUrl: SHARE_IMAGE_URL,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: `${siteConfig.brand.fullName} — ${siteConfig.brand.title}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.brand.metaTitle,
    description: siteConfig.brand.metaDescription,
    images: [SHARE_IMAGE_URL],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: siteConfig.brand.fullName,
      jobTitle: siteConfig.brand.title,
      description: siteConfig.brand.metaDescription,
      url: SITE_URL,
      email: `mailto:${siteConfig.contact.email}`,
      image: `${SITE_URL}${SHARE_IMAGE}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Madurai",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      sameAs: siteConfig.socials
        .filter((s) => s.href.startsWith("https://"))
        .map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: siteConfig.brand.wordmark,
      description: siteConfig.brand.metaDescription,
      publisher: { "@id": `${SITE_URL}/#person` },
      inLanguage: ["en", "ta"],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: `${siteConfig.brand.wordmark} — 1:1 Crypto & Digital Business Mentorship`,
      url: SITE_URL,
      image: `${SITE_URL}${SHARE_IMAGE}`,
      provider: { "@id": `${SITE_URL}/#person` },
      areaServed: ["India", "United Arab Emirates", "Sri Lanka", "Malaysia"],
      availableLanguage: ["English", "Tamil"],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${bodoni.variable} ${montserrat.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ThemeRegistry>
          <ThemePolarityProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
          </ThemePolarityProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
