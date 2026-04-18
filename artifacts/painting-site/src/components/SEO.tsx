import { useEffect } from "react";
import { useLocation } from "react-router-dom";

interface SEOProps {
  title: string;
  description: string;
  canonicalPath?: string;
  image?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  noindex?: boolean;
}

const ORIGIN = typeof window !== "undefined" ? window.location.origin : "";

const upsert = (selector: string, create: () => HTMLElement, set: (el: HTMLElement) => void) => {
  let el = document.head.querySelector(selector) as HTMLElement | null;
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  set(el);
};

export const SEO = ({ title, description, canonicalPath, image, jsonLd, noindex }: SEOProps) => {
  const location = useLocation();

  useEffect(() => {
    document.title = title;

    upsert(
      'meta[name="description"]',
      () => Object.assign(document.createElement("meta"), { name: "description" }),
      (el) => el.setAttribute("content", description),
    );

    upsert(
      'meta[name="robots"]',
      () => Object.assign(document.createElement("meta"), { name: "robots" }),
      (el) => el.setAttribute("content", noindex ? "noindex,nofollow" : "index,follow"),
    );

    const path = canonicalPath ?? location.pathname;
    const canonical = `${ORIGIN}${path}`;

    upsert(
      'link[rel="canonical"]',
      () => Object.assign(document.createElement("link"), { rel: "canonical" }),
      (el) => el.setAttribute("href", canonical),
    );

    const ogTags: Array<[string, string]> = [
      ["og:title", title],
      ["og:description", description],
      ["og:url", canonical],
      ["og:type", "website"],
    ];
    if (image) ogTags.push(["og:image", image]);

    ogTags.forEach(([property, content]) => {
      upsert(
        `meta[property="${property}"]`,
        () => {
          const m = document.createElement("meta");
          m.setAttribute("property", property);
          return m;
        },
        (el) => el.setAttribute("content", content),
      );
    });

    upsert(
      'meta[name="twitter:card"]',
      () => Object.assign(document.createElement("meta"), { name: "twitter:card" }),
      (el) => el.setAttribute("content", "summary_large_image"),
    );
    upsert(
      'meta[name="twitter:title"]',
      () => Object.assign(document.createElement("meta"), { name: "twitter:title" }),
      (el) => el.setAttribute("content", title),
    );
    upsert(
      'meta[name="twitter:description"]',
      () => Object.assign(document.createElement("meta"), { name: "twitter:description" }),
      (el) => el.setAttribute("content", description),
    );

    document.querySelectorAll('script[data-seo-jsonld="true"]').forEach((n) => n.remove());
    if (jsonLd) {
      const blocks = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
      blocks.forEach((block) => {
        const s = document.createElement("script");
        s.type = "application/ld+json";
        s.dataset.seoJsonld = "true";
        s.text = JSON.stringify(block);
        document.head.appendChild(s);
      });
    }
  }, [title, description, canonicalPath, image, jsonLd, noindex, location.pathname]);

  return null;
};
