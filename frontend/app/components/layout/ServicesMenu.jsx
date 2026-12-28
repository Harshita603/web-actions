import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { services } from "../../config/services";
import { navClass } from "./navClass";

const short = { seo: "SEO", ppc: "PPC", smo: "SMO", orm: "ORM" };

export default function ServicesMenu({ onNavigate }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  const close = () => { setOpen(false); onNavigate(); };

  return (
    <div
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) { e.stopPropagation(); setOpen(false); toggle.current.focus(); }
      }}
    >
      <div className="flex items-center justify-between gap-1">
        <NavLink to="/services" onClick={close} className={navClass}>Services</NavLink>
        <button ref={toggle} type="button" className="cursor-pointer px-3 py-2 lg:px-1" aria-label="Show service links" aria-expanded={open} aria-controls="services-menu" onClick={() => setOpen(!open)}>
          <span aria-hidden="true" className={`block size-2 border-r-2 border-b-2 transition-transform ${open ? "-rotate-135" : "rotate-45"}`} />
        </button>
      </div>
      {/* pt-3 keeps the pointer inside the menu while it moves down */}
      <div id="services-menu" className={`${open ? "block" : "hidden"} lg:absolute lg:top-full lg:-left-4 lg:z-20 lg:block lg:w-64 lg:pt-3 lg:transition lg:duration-200 ${open ? "lg:visible lg:translate-y-0 lg:opacity-100" : "lg:invisible lg:-translate-y-2 lg:opacity-0"}`}>
        <ul className="site-pop border-l-2 border-cyan pl-3 lg:rounded-xl lg:border lg:border-slate-200 lg:bg-white lg:p-2 lg:shadow-soft">
          {services.map((s) => (
            <li key={s.slug}>
              <Link to={`/services/${s.slug}`} onClick={close} className="block rounded-lg px-3 py-2 hover:bg-slate-100 hover:text-blue-strong">{short[s.slug] || s.name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
