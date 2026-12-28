import { Router } from "express";
import multer from "multer";
import { login, logout, me } from "../controllers/auth.controller.js";
import * as c from "../controllers/admin.controller.js";
import { checkOrigin, loginLimit, requireAuth, requireRole } from "../middleware/auth.js";
import { schemas, validate } from "../middleware/validate.js";
import { Post } from "../models/content.js";
import { ContactEnquiry, ServiceEnquiry } from "../models/people.js";

const router = Router();
router.post("/auth/login", checkOrigin, loginLimit, validate(schemas.login), login);
router.post("/auth/logout", checkOrigin, requireAuth, logout);
router.get("/auth/me", requireAuth, me);

const admin = Router();
admin.use(checkOrigin, requireAuth);
admin.get("/stats", c.stats);
admin.get("/blogs", c.list(Post, ["title"], ["status", "category"]));
admin.post("/blogs", validate(schemas.blog), c.createBlog);
admin.get("/blogs/:id", c.getOne(Post));
admin.patch("/blogs/:id", validate(schemas.blogUpdate), c.updateBlog);
admin.patch("/blogs/:id/status", validate(schemas.blogStatus), c.setStatus(Post));
admin.delete("/blogs/:id", c.remove(Post));
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024, files: 1 } });
admin.post("/uploads", upload.single("image"), c.uploadImage);

for (const [path, Model] of [["contact-enquiries", ContactEnquiry], ["service-enquiries", ServiceEnquiry]]) {
  const only = requireRole("admin");
  admin.get(`/${path}`, only, c.list(Model, ["name", "email"], ["status", "service"]));
  admin.patch(`/${path}/:id/status`, only, validate(schemas.enquiryStatus), c.setStatus(Model));
  admin.delete(`/${path}/:id`, only, c.remove(Model));
}
router.use("/admin", admin);
export default router;
