import { Post, Project } from "../models/content.js";

const latest = (Model, fields) => async (req, res) => {
  const limit = Math.min(Math.max(Number.parseInt(req.query.limit, 10) || 3, 1), 12);
  const data = await Model.find({ status: "published", publishedAt: { $lte: new Date() } })
    .sort({ publishedAt: -1 })
    .limit(limit)
    .select(`${fields} title slug publishedAt -_id`)
    .lean();
  res.json({ success: true, data });
};

const CARD = "title slug excerpt category tags author coverImage.url coverImage.alt publishedAt -_id";
const live = () => ({ status: "published", publishedAt: { $lte: new Date() } });
const text = (value) => (typeof value === "string" ? value.trim().slice(0, 80) : "");
const int = (value, fallback, max) => Math.min(Math.max(Number.parseInt(value, 10) || fallback, 1), max);

export const getPosts = async (req, res) => {
  const page = int(req.query.page, 1, 1000);
  const limit = int(req.query.limit, 6, 12);
  const filter = live();
  const category = text(req.query.category);
  const q = text(req.query.q);
  if (category) filter.category = category;
  if (text(req.query.tag)) filter.tags = text(req.query.tag);
  if (q) {
    const pattern = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = [{ title: pattern }, { excerpt: pattern }];
  }
  const [data, total, categories] = await Promise.all([
    Post.find(filter).sort({ publishedAt: -1, _id: -1 }).skip((page - 1) * limit).limit(limit).select(CARD).lean(),
    Post.countDocuments(filter),
    Post.distinct("category", live()),
  ]);
  res.json({ success: true, data, categories: categories.sort(), page, pages: Math.ceil(total / limit), total });
};

export const getPost = async (req, res) => {
  const post = await Post.findOne({ ...live(), slug: String(req.params.slug) }).select(`${CARD} content updatedAt seoTitle metaDescription`).lean();
  if (!post) return res.status(404).json({ success: false, message: "Article not found" });
  const related = await Post.find({ ...live(), category: post.category, slug: { $ne: post.slug } })
    .sort({ publishedAt: -1 }).limit(3).select(CARD).lean();
  res.json({ success: true, data: post, related });
};
export const getProjects = latest(Project, "summary service");
