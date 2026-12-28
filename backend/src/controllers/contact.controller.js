import { sendEnquiryMail } from "../config/mail.js";
import { ContactEnquiry } from "../models/people.js";

const inFlight = new Set();

export const submitContact = async (req, res) => {
  const { website, ...data } = req.body;
  const done = () => res.status(201).json({ success: true, message: "Thank you. Your enquiry has been received." });
  if (website) return done(); // spam trap filled

  const key = `${data.email}|${data.message}`;
  if (inFlight.has(key)) return done();
  inFlight.add(key);
  try {
    const since = new Date(Date.now() - 10 * 60000);
    if (await ContactEnquiry.exists({ email: data.email, message: data.message, createdAt: { $gte: since } })) return done();
    const doc = await ContactEnquiry.create(data);
    done();
    // The lead is already saved, so a mail problem never loses it.
    sendEnquiryMail(data)
      .then((sent) => sent && ContactEnquiry.updateOne({ _id: doc._id }, { emailSent: true }))
      .catch((e) => console.error("Enquiry email failed:", e.message));
  } finally {
    inFlight.delete(key);
  }
};
