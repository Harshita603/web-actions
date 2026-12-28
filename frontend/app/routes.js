import { index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.jsx"),
  route("about", "routes/about.jsx"),
  route("services", "routes/services.jsx"),
  route("services/:slug", "routes/service.jsx"),
  route("blog", "routes/blog.jsx"),
  route("blog/:slug", "routes/post.jsx"),
  route("privacy", "routes/privacy.jsx"),
  route("sitemap.xml", "routes/sitemap.js"),
  route("robots.txt", "routes/robots.js"),
  route("contact", "routes/contact.jsx"),
  route("admin/login", "routes/admin/login.jsx"),
  route("admin", "routes/admin/layout.jsx", [
    index("routes/admin/dashboard.jsx", { id: "admin-home" }),
    route("blogs", "routes/admin/blogs.jsx"),
    route("blogs/new", "routes/admin/editor.jsx", { id: "blog-new" }),
    route("blogs/:id", "routes/admin/editor.jsx", { id: "blog-edit" }),
    route("enquiries", "routes/admin/enquiries.jsx"),
    route("service-enquiries", "routes/admin/enquiries.jsx", { id: "service-enquiries" }),
  ]),
  route("*", "routes/not-found.jsx"),
];
