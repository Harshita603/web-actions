import { siteUrl } from "../utils/siteUrl";

export const loader = ({ request }) =>
  new Response(`User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${siteUrl(request)}/sitemap.xml\n`, { headers: { "Content-Type": "text/plain" } });
