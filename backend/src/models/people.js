import mongoose from "mongoose";

const { Schema, model } = mongoose;
const status = { type: String, enum: ["new", "contacted", "converted", "closed"], default: "new" };
const str = { type: String, required: true };

export const Admin = model("Admin", new Schema({
  name: str,
  email: { ...str, unique: true, lowercase: true },
  password: { ...str, select: false },
  role: { type: String, enum: ["admin", "editor"], default: "admin" },
  tokenVersion: { type: Number, default: 0, select: false },
}, { timestamps: true }));

const enquiry = (name, fields) => {
  const schema = new Schema({ name: str, email: str, phone: str, status, ...fields }, { timestamps: true });
  schema.index({ createdAt: -1 });
  schema.index({ email: 1, createdAt: -1 });
  return model(name, schema);
};

export const ContactEnquiry = enquiry("ContactEnquiry", { country: str, company: String, service: str, budget: String, message: str, emailSent: { type: Boolean, default: false } });
export const ServiceEnquiry = enquiry("ServiceEnquiry", { service: str, budget: String, description: str });
