import type { Metadata } from "next";
import { Bodoni_Moda, Montserrat } from "next/font/google";
import ThemeRegistry from "@/theme/ThemeRegistry";
import { ThemePolarityProvider } from "@/components/ThemePolarityProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/data/site";
import "./globals.css";

const bodoni = Bodoni_Moda({ subsets: ["latin"], variable: "--font-bodoni" });
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.brand.siteUrl),
  title: siteConfig.brand.metaTitle,
  description: siteConfig.brand.metaDescription,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.brand.siteUrl,
    siteName: siteConfig.brand.wordmark,
    title: siteConfig.brand.metaTitle,
    description: siteConfig.brand.metaDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.brand.metaTitle,
    description: siteConfig.brand.metaDescription,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${bodoni.variable} ${montserrat.variable}`}>
      <body>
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
