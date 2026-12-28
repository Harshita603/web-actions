import { Router } from "express";
import { getHealth } from "../controllers/health.controller.js";
import { getPost, getPosts, getProjects } from "../controllers/content.controller.js";

import forms from "./forms.js";
import admin from "./admin.js";

const router = Router();
router.get("/health", getHealth);
router.get("/posts", getPosts);
router.get("/posts/:slug", getPost);
router.get("/projects", getProjects);
router.use(forms);
router.use(admin);
export default router;
