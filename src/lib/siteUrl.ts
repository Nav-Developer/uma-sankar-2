import { siteConfig } from "@/data/site";

/**
 * Resolves the canonical public URL across Vercel, custom domains, and local builds.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return vercelProd.startsWith("http")
      ? vercelProd.replace(/\/+$/, "")
      : `https://${vercelProd.replace(/\/+$/, "")}`;
  }

  const vercelPreview = process.env.VERCEL_URL?.trim();
  if (vercelPreview) {
    return vercelPreview.startsWith("http")
      ? vercelPreview.replace(/\/+$/, "")
      : `https://${vercelPreview.replace(/\/+$/, "")}`;
  }

  return siteConfig.brand.siteUrl.replace(/\/+$/, "");
}
