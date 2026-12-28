import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { Admin } from "../models/people.js";

const cookie = { httpOnly: true, sameSite: "lax", secure: env.nodeEnv === "production", path: "/api/v1" };
const profile = ({ _id, name, email, role }) => ({ id: _id, name, email, role });
const dummy = bcrypt.hashSync("timing-equaliser", 12);

export const login = async (req, res) => {
  const admin = await Admin.findOne({ email: req.body.email }).select("+password +tokenVersion");
  const ok = await bcrypt.compare(req.body.password, admin?.password || dummy);
  if (!admin || !ok) return res.status(401).json({ success: false, message: "Incorrect email or password" });
  const token = jwt.sign({ sub: admin.id, v: admin.tokenVersion }, env.jwtSecret, { expiresIn: "8h" });
  res.cookie("token", token, { ...cookie, maxAge: 8 * 3600 * 1000 }).json({ success: true, data: profile(admin) });
};

// Logs out every session for this account.
export const logout = async (req, res) => {
  await Admin.updateOne({ _id: req.admin._id }, { $inc: { tokenVersion: 1 } });
  res.clearCookie("token", cookie).json({ success: true });
};

export const me = (req, res) => res.json({ success: true, data: profile(req.admin) });
