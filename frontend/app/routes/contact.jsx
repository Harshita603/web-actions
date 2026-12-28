import { useState } from "react";
import FaqSection from "../components/ui/FaqSection";
import Button from "../components/ui/Button";
import ContactForm from "../components/ui/ContactForm";
import SectionHeading from "../components/ui/SectionHeading";
import { services } from "../config/services";
import { site } from "../config/site";
import { pageMeta } from "../utils/meta";

export const meta = () => pageMeta("Contact Us", `Send ${site.name} an enquiry about SEO, PPC, social media, reputation management, web or app development.`, "/contact");

export default function Contact() {
  const [service, setService] = useState("");
  const tel = `tel:${site.phone.replace(/\s/g, "")}`;
  const pick = (slug) => {
    setService(slug);
    document.getElementById("enquiry").scrollIntoView();
  };

  return (<>
    <section className="aurora bg-navy py-16 text-white">
      <div className="wrap">
        <h1 className="text-4xl font-extrabold sm:text-5xl">Let’s talk about your project</h1>
        <p className="mt-4 max-w-xl text-lg text-slate-300">Tell us what you want to achieve, wherever your business is based.</p>
      </div>
    </section>

    <section className="wrap pt-14">
      <SectionHeading title="What can we help with?">Select a service to start your enquiry.</SectionHeading>
      <div className="mt-6 flex flex-wrap gap-3">
        {[...services, { slug: "other", name: "Other" }].map((s) => <Button key={s.slug} variant={service === s.slug ? "primary" : "secondary"} aria-pressed={service === s.slug} onClick={() => pick(s.slug)}>{s.name}</Button>)}
      </div>
    </section>

    <div id="enquiry" className="wrap grid scroll-mt-24 gap-12 py-14 lg:grid-cols-[2fr_1fr]">
      <section><h2 className="mb-6 text-2xl font-extrabold">Send an enquiry</h2><ContactForm service={service} onService={setService} /></section>
      <aside>
        <h2 className="mb-4 text-2xl font-extrabold">Contact information</h2>
        <address className="space-y-3 not-italic">
          <p className="font-bold">{site.name} {site.subtitle}</p>
          <p><a className="text-blue-strong underline" href={tel}>{site.phone}</a></p>
          <p><a className="text-blue-strong underline break-all" href={`mailto:${site.email}`}>{site.email}</a></p>
          {site.address && <p>{site.address}</p>}
        </address>
      </aside>
    </div>

    <section className="bg-slate-50 py-14">
      <div className="wrap flex flex-wrap items-center justify-between gap-6">
        <h2 className="text-2xl font-extrabold">Prefer to talk about a business enquiry?</h2>
        <div className="flex flex-wrap gap-3"><Button href={tel}>Call us</Button><Button variant="secondary" href={`mailto:${site.email}`}>Email us</Button></div>
      </div>
    </section>

    <FaqSection />
  </>);
}
