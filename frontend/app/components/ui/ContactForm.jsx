import { useEffect, useRef, useState } from "react";
import { api } from "../../services/api";
import { services } from "../../config/services";
import Button from "./Button";

// name, label, max length, required, extra input props
const fields = [
  ["name", "Full name", 80, true, { autoComplete: "name" }],
  ["email", "Email address", 120, true, { type: "email", autoComplete: "email" }],
  ["phone", "Phone with country code", 20, true, { type: "tel", autoComplete: "tel", placeholder: "+ country code and number" }],
  ["country", "Country", 60, true, { autoComplete: "country-name" }],
  ["company", "Company name (optional)", 120, false, { autoComplete: "organization" }],
  ["budget", "Project budget (optional)", 60, false, { placeholder: "Include the currency" }],
];

function check(v) {
  const errors = {};
  if (v.name.trim().length < 2) errors.name = "Enter your full name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) errors.email = "Enter a valid email address";
  if (!/^\+[1-9][\d\s()-]{6,19}$/.test(v.phone.trim())) errors.phone = "Start with + and your country code";
  if (v.country.trim().length < 2) errors.country = "Enter your country";
  if (!v.service) errors.service = "Choose a service";
  if (v.message.trim().length < 10) errors.message = "Write at least 10 characters";
  return errors;
}

export default function ContactForm({ service, onService }) {
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle");
  const [failure, setFailure] = useState("");
  const [ready, setReady] = useState(false);
  const sending = useRef(false);
  useEffect(() => setReady(true), []);

  const submit = async (e) => {
    e.preventDefault();
    if (sending.current) return;
    const form = e.target;
    const values = Object.fromEntries(new FormData(form));
    const found = check(values);
    setErrors(found);
    setFailure("");
    const first = Object.keys(found)[0];
    if (first) return form.elements[first].focus();
    sending.current = true;
    setState("sending");
    try {
      await api.post("/contact-enquiries", values);
      setState("sent");
      onService("");
    } catch (err) {
      setErrors(Object.fromEntries((err.response?.data?.errors || []).map((x) => [x.field, x.message])));
      setFailure(err.userMessage);
      setState("idle");
    }
    sending.current = false;
  };

  if (state === "sent")
    return (
      <div role="status" className="rounded-xl border border-green-700 p-6">
        <p className="mb-4 font-bold">Thank you. Your enquiry has been received.</p>
        <Button variant="secondary" onClick={() => setState("idle")}>Send another enquiry</Button>
      </div>
    );

  const a11y = (name) => ({ id: name, name, className: "input", "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `${name}-error` : undefined });
  const wrap = (name, label, control, wide) => (
    <div key={name} className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={name} className="mb-1 block font-semibold">{label}</label>
      {control}
      {errors[name] && <p id={`${name}-error`} className="mt-1 text-sm text-red-700">{errors[name]}</p>}
    </div>
  );

  return (
    <form method="post" noValidate onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      {fields.map(([name, label, max, required, extra]) => wrap(name, label, <input {...a11y(name)} maxLength={max} required={required} {...extra} />))}
      {wrap("service", "Service required",
        <select {...a11y("service")} required value={service} onChange={(e) => onService(e.target.value)}>
          <option value="">Choose a service</option>
          {services.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
          <option value="other">Other</option>
        </select>, true)}
      {wrap("message", "Message", <textarea {...a11y("message")} rows="5" maxLength="3000" required />, true)}
      <input name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" className="hidden" />
      {failure && <p role="alert" className="text-red-700 sm:col-span-2">{failure}</p>}
      <p className="text-sm text-grey sm:col-span-2">We use these details only to respond to your enquiry.</p>
      <Button type="submit" className="sm:col-span-2" disabled={!ready || state === "sending"}>{state === "sending" ? "Sending…" : "Send enquiry"}</Button>
    </form>
  );
}
