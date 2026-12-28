import { api } from "./api";

// Returns null when the API is unavailable, so the page still renders.
const list = (path) =>
  api.get(path, { params: { limit: 3 }, timeout: 3000 })
    .then((r) => (Array.isArray(r.data?.data) ? r.data.data : null))
    .catch(() => null);

export const fetchLatestPosts = () => list("/posts");
export const fetchBlog = (params) => api.get("/posts", { params, timeout: 5000 }).then((r) => r.data);
export const fetchPost = (slug) => api.get(`/posts/${encodeURIComponent(slug)}`, { timeout: 5000 }).then((r) => r.data);
export const fetchFeaturedProjects = () => list("/projects");
