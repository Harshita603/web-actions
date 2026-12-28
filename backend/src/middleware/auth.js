import jwt from "jsonwebtoken";
import { rateLimit } from "express-rate-limit";
import { env } from "../config/env.js";
import { Admin } from "../models/people.js";

const deny = (res, status, message) => res.status(status).json({ success: false, message });

export const requireAuth = async (req, res, next) => {
  let payload;
  try {
    payload = jwt.verify(req.cookies.token, env.jwtSecret, { algorithms: ["HS256"] });
  } catch {
    return deny(res, 401, "Please sign in");
  }
  const admin = await Admin.findById(payload.sub).select("+tokenVersion");
  if (!admin || admin.tokenVersion !== payload.v) return deny(res, 401, "Please sign in");
  req.admin = admin;
  next();
};

export const requireRole = (...roles) => (req, res, next) =>
  roles.includes(req.admin.role) ? next() : deny(res, 403, "You do not have access");

// CSRF defence: state-changing requests must come from an allowed origin.
export const checkOrigin = (req, res, next) =>
  ["GET", "HEAD", "OPTIONS"].includes(req.method) || env.clientOrigins.includes(req.get("origin"))
    ? next() : deny(res, 403, "Origin not allowed");

const limiter = (limit, windowMinutes, extra) => rateLimit({
  limit, windowMs: windowMinutes * 60000, standardHeaders: "draft-8", legacyHeaders: false,
  message: { success: false, message: "Too many attempts. Please try again later." }, ...extra,
});
export const loginLimit = limiter(5, 15, { skipSuccessfulRequests: true });
export const submitLimit = limiter(5, 60);
