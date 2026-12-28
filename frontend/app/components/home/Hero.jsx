import Button from "../ui/Button";
import { DashboardVisual } from "./Visuals";
import { site } from "../../config/site";

const line = (d) => ({ "--d": d });

// Entrance motion is plain CSS: it starts on first paint (no waiting for JavaScript) and the text stays in the page throughout.
export default function Hero() {
  return (
    <section data-no-reveal className="aurora bg-navy text-white">
      <div aria-hidden="true" className="parallax pointer-events-none absolute top-16 right-[6%] -z-10" style={{ "--p": "-70px" }}><div className="shape size-56 rounded-full border-2 border-cyan/35" /></div>
      <div aria-hidden="true" className="parallax pointer-events-none absolute bottom-10 left-[42%] -z-10" style={{ "--p": "-40px" }}><div className="shape size-24 rotate-12 rounded-3xl bg-gradient-to-br from-blue/30 to-cyan/20" style={{ animationDelay: "-5s" }} /></div>
      <div className="wrap grid items-center gap-12 py-16 lg:grid-cols-[6fr_5fr] lg:py-24">
        <div>
          <p className="hero-in glass mb-5 inline-block rounded-full px-4 py-1.5 text-sm font-semibold tracking-wide text-cyan" style={line(0)}>Digital marketing · Web · Apps</p>
          <h1 className="text-4xl font-extrabold sm:text-6xl">
            <span className="hero-in block" style={line(1)}>Digital growth,</span>
            <span className="hero-in block" style={line(2)}>backed by</span>
            <span className="hero-in text-gradient block" style={line(3)}>technology that works</span>
          </h1>
          <p className="hero-in mt-6 max-w-xl text-lg text-grey" style={line(5)}>We help startups and established businesses get found, win enquiries and protect their reputation online, then build the websites and apps behind it.</p>
          <div className="hero-in mt-8 flex flex-wrap gap-4" style={line(6)}>
            <Button to="/services">Explore Our Services</Button>
            <Button to="/contact" variant="secondary">Contact Us</Button>
          </div>
        </div>
        <div className="hero-visual relative mx-auto w-full max-w-md">
          <DashboardVisual />
          <div className="bob keep-light absolute -top-5 -right-3 rounded-xl p-2 shadow-2xl sm:-right-6"><img src="/logo-mark.png" alt={`${site.name} logo`} width="96" height="57" fetchPriority="high" /></div>
        </div>
      </div>
    </section>
  );
}
