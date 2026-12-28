import mongoose from "mongoose";

const shared = {
  title: { type: String, required: true, trim: true, maxlength: 160 },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true, match: /^[a-z0-9]+(-[a-z0-9]+)*$/ },
  status: { type: String, enum: ["draft", "published"], default: "draft" },
  publishedAt: Date,
};

const define = (name, fields) => {
  const schema = new mongoose.Schema({ ...shared, ...fields }, { timestamps: true });
  schema.pre("validate", function () {
    if (this.status === "published" && !this.publishedAt) this.publishedAt = new Date();
  });
  schema.index({ status: 1, publishedAt: -1 });
  return mongoose.model(name, schema);
};

export const Post = define("Post", { excerpt: { type: String, required: true, maxlength: 300 },
  content: { type: String, required: true },
  category: { type: String, required: true, trim: true, maxlength: 60 },
  author: { type: String, required: true, trim: true, maxlength: 80 },
  coverImage: { url: { type: String, match: /^(https:\/\/|\/)/ }, alt: { type: String, default: "" }, publicId: String },
  tags: [String],
  seoTitle: String,
  metaDescription: String,
});
export const Project = define("Project", {
  summary: { type: String, required: true, maxlength: 300 },
  service: { type: String, required: true },
});
