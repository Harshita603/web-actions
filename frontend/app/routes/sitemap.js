import { services } from "../config/services";
import { fetchBlog } from "../services/content";
import { siteUrl } from "../utils/siteUrl";

export async function loader({ request }) {
  const paths = ["/", "/about", "/services", ...services.map((s) => `/services/${s.slug}`), "/blog", "/contact", "/privacy"];
  try {
    for (let page = 1, pages = 1; page <= pages && page <= 500; page++) {
      const result = await fetchBlog({ page, limit: 12 });
      pages = result.pages;
      paths.push(...result.data.map((p) => `/blog/${p.slug}`));
    }
  } catch {
    return new Response("Sitemap temporarily unavailable", { status: 503 });
  }
  const base = siteUrl(request);
  const urls = paths.map((p) => `<url><loc>${base}${p}</loc></url>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { "Content-Type": "application/xml" } });
}
