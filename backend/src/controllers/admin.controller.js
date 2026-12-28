import { v2 as cloudinary } from "cloudinary";
import { Post } from "../models/content.js";
import { ContactEnquiry } from "../models/people.js";

const fail = (res, status, message) => res.status(status).json({ success: false, message });
const found = (res, doc) => (doc ? res.json({ success: true, data: doc }) : fail(res, 404, "Not found"));

export const list = (Model, searchFields, filters) => async (req, res) => {
  const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1);
  const filter = {};
  for (const key of filters) if (typeof req.query[key] === "string" && req.query[key]) filter[key] = req.query[key];
  if (typeof req.query.q === "string" && req.query.q) {
    const pattern = new RegExp(req.query.q.slice(0, 80).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = searchFields.map((f) => ({ [f]: pattern }));
  }
  const [data, total] = await Promise.all([
    Model.find(filter).sort({ createdAt: -1 }).skip((page - 1) * 20).limit(20).lean(),
    Model.countDocuments(filter),
  ]);
  res.json({ success: true, data, page, total });
};

export const getOne = (Model) => async (req, res) => found(res, await Model.findById(req.params.id));

export const setStatus = (Model) => async (req, res) => {
  const doc = await Model.findById(req.params.id);
  if (doc) await doc.set("status", req.body.status).save();
  found(res, doc);
};

const dropImage = async (publicId) => {
  if (publicId?.startsWith("web-actions/") && process.env.CLOUDINARY_URL) await cloudinary.uploader.destroy(publicId).catch((e) => console.error("Image cleanup failed:", e.message));
};

export const remove = (Model) => async (req, res) => {
  const doc = await Model.findByIdAndDelete(req.params.id);
  await dropImage(doc?.coverImage?.publicId);
  found(res, doc);
};

export const createBlog = async (req, res) =>
  res.status(201).json({ success: true, data: await Post.create({ author: req.admin.name, ...req.body }) });

export const updateBlog = async (req, res) => {
  const doc = await Post.findById(req.params.id);
  if (!doc) return fail(res, 404, "Not found");
  const previous = doc.coverImage?.publicId;
  await doc.set(req.body).save();
  if (previous && previous !== doc.coverImage?.publicId) await dropImage(previous);
  found(res, doc);
};

const isImage = (b) => b.subarray(0, 3).toString("hex") === "ffd8ff" || b.subarray(0, 8).toString("hex") === "89504e470d0a1a0a" || (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP");

export const uploadImage = async (req, res) => {
  if (!process.env.CLOUDINARY_URL) return fail(res, 503, "Image uploads are not configured");
  if (!req.file || !isImage(req.file.buffer)) return fail(res, 400, "Send a JPEG, PNG or WebP file in the 'image' field");
  const result = await new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream({ folder: "web-actions/blog", resource_type: "image" }, (e, r) => (e ? reject(new Error(e.message)) : resolve(r))).end(req.file.buffer);
  });
  res.status(201).json({ success: true, data: { url: result.secure_url, publicId: result.public_id } });
};

const recent = (Model, fields) => Model.find().sort({ createdAt: -1 }).limit(5).select(fields).lean();

export const stats = async (req, res) => {
  const [total, published, categories, posts] = await Promise.all([
    Post.countDocuments(), Post.countDocuments({ status: "published" }), Post.distinct("category"), recent(Post, "title status createdAt"),
  ]);
  const data = { blogs: { total, published, draft: total - published }, categories, posts };
  if (req.admin.role === "admin") {
    const [all, fresh, latest] = await Promise.all([ContactEnquiry.countDocuments(), ContactEnquiry.countDocuments({ status: "new" }), recent(ContactEnquiry, "name service status createdAt")]);
    data.enquiries = { total: all, new: fresh, recent: latest };
  }
  res.json({ success: true, data });
};
