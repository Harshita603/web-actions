import { PageIntro } from "../components/ui/Blocks";
import SectionHeading from "../components/ui/SectionHeading";
import ServiceCard from "../components/ui/ServiceCard";
import CTASection from "../components/ui/CTASection";
import { services } from "../config/services";
import { pageMeta } from "../utils/meta";

export const meta = () => pageMeta("Services", "SEO, PPC, SMO and ORM, plus web development and app development services.", "/services");

const categories = [
  ["Digital marketing", (s) => s.group === "marketing", "lg:grid-cols-4"],
  ["Web development", (s) => s.slug === "web-development", ""],
  ["App development", (s) => s.slug === "app-development", ""],
];

export default function Services() {
  return (<>
    <PageIntro title="Our services">Choose one service or combine them around a single goal.</PageIntro>
    {categories.map(([title, match, cols], i) => (
      <section key={title} className={i === 1 ? "tone-white py-16" : "pb-16"}><div className="wrap">
        <SectionHeading title={title} />
        <ul className={`mt-8 grid gap-5 sm:grid-cols-2 ${cols}`}>{services.filter(match).map((s) => <ServiceCard key={s.slug} service={s} />)}</ul>
      </div></section>
    ))}
    <CTASection />
  </>);
}
