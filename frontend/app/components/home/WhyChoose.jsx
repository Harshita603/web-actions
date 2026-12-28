import { Compass, SlidersHorizontal, Cpu, MessagesSquare, TrendingUp, RefreshCw } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import { DashboardVisual } from "./Visuals";
import { site } from "../../config/site";

const reasons = [
  [Compass, "Strategic Digital Approach", "We start from your business goal and choose channels to fit it."],
  [SlidersHorizontal, "Customized Business Solutions", "Scope is shaped around your market, budget and stage."],
  [Cpu, "Technology-Driven Execution", "Marketing and development inform each other, from tracking to page speed."],
  [MessagesSquare, "Transparent Communication", "You know what is being done, why, and what comes next."],
  [TrendingUp, "Focus on Business Growth", "We agree what to measure before the work begins."],
  [RefreshCw, "Continuous Optimization", "We review results regularly and refine the plan."],
];
const chips = ["Goals defined first", "Progress reported", "Always improving"];

export default function WhyChoose() {
  return (
    <section className="py-20">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading title={`Why choose ${site.name}`}>Six principles behind every project we take on.</SectionHeading>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {reasons.map(([Icon, t, d]) => (
              <li key={t} className="glass group rounded-xl p-4 transition hover:-translate-y-1 hover:border-cyan/60">
                <Icon aria-hidden="true" className="mb-3 size-7 text-cyan transition group-hover:scale-110" />
                <h3 className="font-bold">{t}</h3><p className="mt-1 text-sm text-grey">{d}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <DashboardVisual />
          <ul aria-label="Our commitments" className="mt-4 flex flex-wrap gap-2">
            {chips.map((c, i) => <li key={c} className="bob glass rounded-full px-4 py-2 text-sm font-semibold" style={{ animationDelay: `${i * 1.2}s` }}><span aria-hidden="true" className="mr-2 inline-block size-2 rounded-full bg-cyan" />{c}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
