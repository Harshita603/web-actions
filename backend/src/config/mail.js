import nodemailer from "nodemailer";
import { brandName } from "./brand.js";

export async function sendEnquiryMail(enquiry) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO, SEND_CONFIRMATION } = process.env;
  const from = MAIL_FROM || SMTP_USER;
  if (!SMTP_HOST || !MAIL_TO || !from) return false;
  const port = Number(SMTP_PORT) || 465;
  const transport = nodemailer.createTransport({
    host: SMTP_HOST, port, secure: port === 465, connectionTimeout: 10000, socketTimeout: 20000,
    ...(SMTP_USER && { auth: { user: SMTP_USER, pass: SMTP_PASS } }),
  });
  const keys = ["name", "email", "phone", "country", "company", "service", "budget", "message"];
  await transport.sendMail({
    from, to: MAIL_TO, replyTo: enquiry.email, subject: `New website enquiry: ${enquiry.service}`,
    text: keys.map((k) => `${k}: ${enquiry[k] || "-"}`).join("\n"),
  });
  if (SEND_CONFIRMATION === "true") {
    // No visitor-typed text here, so the form cannot be used to send spam to others.
    await transport.sendMail({
      from, to: enquiry.email, subject: `We received your enquiry | ${brandName}`,
      text: `Thank you for contacting ${brandName}. We have received your enquiry and will review it.\n\nIf you did not send it, you can ignore this email.`,
    }).catch((e) => console.error("Confirmation email failed:", e.message));
  }
  return true;
}
