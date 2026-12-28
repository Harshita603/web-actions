import { site } from "../config/site";

export function pageMeta(title, description, path) {
  const full = `${title} | ${site.name}`;
  const base = import.meta.env.VITE_SITE_URL?.replace(/\/$/, "");
  return [
    { title: full },
    { name: "description", content: description },
    { property: "og:title", content: full },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: full },
    { name: "twitter:description", content: description },
    ...(base ? [{ property: "og:image", content: `${base}/og.png` }, { name: "twitter:image", content: `${base}/og.png` }] : []),
    ...(base ? [{ tagName: "link", rel: "canonical", href: base + path }, { property: "og:url", content: base + path }] : []),
  ];
}
