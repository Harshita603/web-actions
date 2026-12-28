import { Link } from "react-router";
import Logo from "./Logo";
import { site } from "../../config/site";
import { services } from "../../config/services";

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="wrap grid gap-8 py-12 sm:grid-cols-3">
        <div>
          <Logo onDark />
          <p className="mt-4 text-slate-300">Digital marketing, web and app development.</p>
        </div>
        <address className="space-y-2 not-italic">
          <h2 className="font-bold">Contact</h2>
          <p><a className="underline" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></p>
          <p><a className="underline break-all" href={`mailto:${site.email}`}>{site.email}</a></p>
          </address>
        <nav aria-label="Services">
          <h2 className="mb-2 font-bold">Services</h2>
          <ul className="space-y-2">{services.map((s) => <li key={s.slug}><Link className="hover:underline" to={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul>
        </nav>
      </div>
      <p className="wrap border-t border-white/15 py-5 text-sm text-slate-300">© {new Date().getFullYear()} {site.name} · <Link className="underline" to="/privacy">Privacy Policy</Link></p>
    </footer>
  );
}
