import { z } from "zod";

// Plain text only: HTML tags and control characters are removed.
const clean = (v) => v.replace(/<[^>]*>/g, "").replace(/[\u0000-\u0008\u000b-\u001f]/g, "").trim();
const text = (max, min = 1) => z.string().max(max).transform(clean).pipe(z.string().min(min));
const person = {
  name: text(80, 2),
  email: z.email().max(120).toLowerCase(),
  phone: z.string().trim().regex(/^\+?[\d\s()-]{7,20}$/),
};
const service = z.enum(["seo", "ppc", "smo", "orm", "web-development", "app-development"]);

const blog = z.strictObject({
  title: text(160), slug: z.string().max(160).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  excerpt: text(300), content: z.string().min(1).max(60000), category: text(60), author: text(80).optional(),
  tags: z.array(text(40)).max(10).optional(), seoTitle: text(70, 0).optional(), metaDescription: text(170, 0).optional(),
  coverImage: z.strictObject({ url: z.url({ protocol: /^https$/ }), alt: text(160, 0).optional(), publicId: z.string().max(200).optional() }).nullable().optional(),
  status: z.enum(["draft", "published"]).optional(),
});

export const schemas = {
  login: z.strictObject({ email: z.email().toLowerCase(), password: z.string().min(1).max(72) }),
  contact: z.strictObject({ ...person, phone: z.string().trim().regex(/^\+[1-9][\d\s()-]{6,19}$/, "Start with + and your country code"), country: text(60, 2), company: text(120, 0).optional(), service: z.enum([...service.options, "other"]), budget: text(60, 0).optional(), message: text(3000, 10), website: z.string().max(200).optional() }),
  serviceEnquiry: z.strictObject({ ...person, service, budget: text(60, 0).optional(), description: text(3000, 10) }),
  enquiryStatus: z.strictObject({ status: z.enum(["new", "contacted", "converted", "closed"]) }),
  blog,
  blogUpdate: blog.partial(),
  blogStatus: z.strictObject({ status: z.enum(["draft", "published"]) }),
};

export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (result.success) {
    req.body = result.data;
    return next();
  }
  res.status(400).json({ success: false, message: "Validation failed", errors: result.error.issues.map((i) => ({ field: i.path.join("."), message: i.message })) });
};
