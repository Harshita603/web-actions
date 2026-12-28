// Usage: npm run post -- path/to/article.json  (creates, or updates the same slug)
import { readFile } from "node:fs/promises";
import mongoose from "mongoose";
import { Post } from "../src/models/content.js";

try {
  const article = JSON.parse(await readFile(process.argv[2], "utf8"));
  await mongoose.connect(process.env.MONGODB_URI);
  const doc = (await Post.findOne({ slug: article.slug })) || new Post();
  await doc.set(article).save();
  console.log(`Saved "${doc.title}" (${doc.status})`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
