import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router";
import Logo from "./Logo";
import ServicesMenu from "./ServicesMenu";
import { navClass } from "./navClass";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  const close = () => setOpen(false);
  const item = (to, label) => <NavLink to={to} end={to === "/"} onClick={close} className={navClass}>{label}</NavLink>;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white" onKeyDown={(e) => e.key === "Escape" && close()}>
      <div className="wrap flex flex-wrap items-center justify-between gap-x-3 py-3">
        <Logo onDark />
        <button type="button" className="rounded-lg border border-slate-300 px-4 py-2 font-semibold lg:hidden" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="menu" aria-label="Main" className={`flex w-full flex-col overflow-y-auto transition-[max-height,opacity] duration-300 lg:visible lg:mt-0 lg:max-h-none lg:w-auto lg:flex-row lg:items-center lg:gap-8 lg:overflow-visible lg:opacity-100 ${open ? "mt-3 max-h-[calc(100dvh-5rem)] opacity-100" : "invisible max-h-0 opacity-0"}`}>
          {item("/", "Home")}
          {item("/about", "About Us")}
          <ServicesMenu onNavigate={close} />
          {item("/blog", "Blog")}
          {item("/contact", "Contact Us")}
        </nav>
      </div>
    </header>
  );
}
