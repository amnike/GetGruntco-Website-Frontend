import { useEffect } from "react";

const BASE_URL = "https://getgrunt.co";
const DEFAULT_IMAGE = "https://getgrunt.co/website-preview.png";

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  path?: string;
  ogImage?: string;
  jsonLd?: object | object[];
}

function setMeta(name: string, content: string, property = false) {
  const attr = property ? "property" : "name";
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLink(rel: string, href: string) {
  let el = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function setJsonLd(data: object | object[]) {
  const existing = document.querySelectorAll('script[data-seo-jsonld]');
  existing.forEach(el => el.remove());

  const schemas = Array.isArray(data) ? data : [data];
  schemas.forEach(schema => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-seo-jsonld", "true");
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  });
}

export function useSEO({ title, description, keywords, path, ogImage, jsonLd }: SEOProps) {
  useEffect(() => {
    const canonicalUrl = path ? `${BASE_URL}${path}` : BASE_URL;
    const image = ogImage ? `${BASE_URL}${ogImage}` : DEFAULT_IMAGE;

    document.title = title;

    setMeta("description", description);
    if (keywords) setMeta("keywords", keywords);
    setMeta("robots", "index, follow");

    setMeta("og:title", title, true);
    setMeta("og:description", description, true);
    setMeta("og:type", "website", true);
    setMeta("og:url", canonicalUrl, true);
    setMeta("og:image", image, true);
    setMeta("og:site_name", "Grunt", true);

    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    setMeta("twitter:image", image);

    setLink("canonical", canonicalUrl);

    if (jsonLd) {
      setJsonLd(jsonLd);
    }
  }, [title, description, keywords, path, jsonLd]);
}
