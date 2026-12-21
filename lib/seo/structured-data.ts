import { absoluteUrl, seoConfig } from "./seo.config";

export type JsonLd = Record<string, unknown>;

const websiteId = absoluteUrl("/#website");
const language = seoConfig.locale.replace("_", "-");

export function buildWebSiteSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    inLanguage: language,
    name: seoConfig.siteName,
    url: absoluteUrl("/"),
  };
}

type PageData = {
  title?: string;
  description?: string;
  image?: string;
  lastModified?: string;
  noIndex?: boolean;
};

export function buildWebPageSchema(path: string, page?: PageData): JsonLd | null {
  if (page?.noIndex) return null;

  const url = absoluteUrl(path);
  const image = page?.image ?? seoConfig.defaultOgImage;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": url + "#webpage",
    url,
    name: page?.title ?? seoConfig.defaultTitle,
    description: page?.description ?? seoConfig.defaultDescription,
    inLanguage: language,
    isPartOf: { "@id": websiteId },
    image: image ? absoluteUrl(image) : undefined,
    dateModified: page?.lastModified,
  };
}
