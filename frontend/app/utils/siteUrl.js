export const siteUrl = (request) => (import.meta.env.VITE_SITE_URL || new URL(request.url).origin).replace(/\/$/, "");
