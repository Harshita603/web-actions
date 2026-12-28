import { Router } from "express";
import { submitLimit } from "../middleware/auth.js";
import { schemas, validate } from "../middleware/validate.js";
import { ContactEnquiry, ServiceEnquiry } from "../models/people.js";

import { submitContact } from "../controllers/contact.controller.js";

const router = Router();
const submit = (Model) => async (req, res) => {
  await Model.create(req.body);
  res.status(201).json({ success: true, message: "Thank you. Your enquiry has been received." });
};
router.post("/contact-enquiries", submitLimit, validate(schemas.contact), submitContact);
router.post("/service-enquiries", submitLimit, validate(schemas.serviceEnquiry), submit(ServiceEnquiry));
export default router;
