import { data, Link } from "react-router";
import SectionHeading from "../components/ui/SectionHeading";
import ServiceVisual from "../components/ui/ServiceVisual";
import Accordion from "../components/ui/Accordion";
import CTASection from "../components/ui/CTASection";
import Button from "../components/ui/Button";
import { services } from "../config/services";
import { details, split } from "../config/serviceDetails";
import { pageMeta } from "../utils/meta";

export function loader({ params }) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) throw data(null, { status: 404, statusText: "Not Found" });
  return service;
}

export const meta = ({ loaderData: s }) => (s ? pageMeta(details[s.slug].title, details[s.slug].intro, `/services/${s.slug}`) : [{ title: "Page not found" }]);

export default function Service({ loaderData: s }) {
  const d = details[s.slug];
  return (<div key={s.slug}>
    <section className="aurora bg-navy text-white">
      <div className="wrap grid items-center gap-12 py-16 lg:grid-cols-2">
        <div>
          <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-300"><Link to="/services" className="underline">Services</Link> / {s.name}</nav>
          <h1 className="text-4xl font-extrabold sm:text-5xl">{d.headline}</h1>
          <Button to="/contact" className="mt-8">Discuss your project</Button>
        </div>
        <ServiceVisual slug={s.slug} />
      </div>
    </section>

    <section className="wrap py-16">
      <SectionHeading title={`What is included in ${s.name}`}>{d.intro}</SectionHeading>
      <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {d.topics.map((p) => { const [t, text] = split(p); return <li key={t} className="border-t-2 border-slate-200 pt-4"><h3 className="text-lg font-bold">{t}</h3><p className="mt-2 text-grey">{text}</p></li>; })}
      </ul>
    </section>

    <section className="bg-slate-50 py-16">
      <div className="wrap grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading title="Benefits" />
          <ul className="mt-6 list-disc space-y-3 pl-5 marker:text-cyan">{d.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
        </div>
        <div>
          <SectionHeading title="Our working process" />
          <ol className="mt-6 space-y-3">{d.process.map((p, i) => <li key={p} className="flex items-center gap-4"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy font-bold text-white">{i + 1}</span>{p}</li>)}</ol>
        </div>
      </div>
    </section>

    <section className="wrap max-w-3xl py-16">
      <SectionHeading title="Frequently asked questions" />
      <div className="mt-6"><Accordion items={d.faqs.map((f) => { const [q, a] = f.split("?: "); return { q: `${q}?`, a }; })} /></div>
      <h2 className="mt-12 text-lg font-bold">Other services</h2>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
        {services.filter((o) => o.slug !== s.slug).map((o) => <li key={o.slug}><Link className="text-blue-strong underline" to={`/services/${o.slug}`}>{o.name}</Link></li>)}
      </ul>
    </section>
    <CTASection title={`Talk to us about ${s.name}`} />
  </div>);
}
