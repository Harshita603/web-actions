import { Link } from "react-router";
import { Search, MousePointerClick, Share2, ShieldCheck, Code2, Smartphone } from "lucide-react";

const icons = { seo: Search, ppc: MousePointerClick, smo: Share2, orm: ShieldCheck, "web-development": Code2, "app-development": Smartphone };

export default function ServiceCard({ service }) {
  const Icon = icons[service.slug];
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-soft">
      <span aria-hidden="true" className="brand-line absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform group-hover:scale-x-100 group-focus-within:scale-x-100" />
      <Icon aria-hidden="true" className="mb-5 size-8 text-blue-strong" />
      <h3 className="text-lg font-bold">{service.name}</h3>
      <p className="mt-2 mb-5 grow text-grey">{service.summary}</p>
      <Link to={`/services/${service.slug}`} className="font-semibold text-blue-strong after:absolute after:inset-0">
        Learn more<span className="sr-only"> about {service.name}</span>
      </Link>
    </li>
  );
}
