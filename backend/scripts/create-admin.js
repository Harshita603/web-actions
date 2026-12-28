// ADMIN_NAME="..." ADMIN_EMAIL="..." ADMIN_PASSWORD="..." npm run admin:create
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import { Admin } from "../src/models/people.js";

const { ADMIN_NAME: name, ADMIN_EMAIL: email, ADMIN_PASSWORD: password, MONGODB_URI } = process.env;
try {
  if (!name || !email || !password || password.length < 12 || Buffer.byteLength(password) > 72)
    throw new Error("Set ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD (12 to 72 characters)");
  await mongoose.connect(MONGODB_URI);
  await Admin.create({ name, email, password: await bcrypt.hash(password, 12) });
  console.log("Admin created");
} catch (error) {
  console.error(error.code === 11000 ? "That email already exists" : error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
