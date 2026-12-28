import { site } from "../config/site";
import BubbleField from "../components/ui/Bubbles";
import Hero from "../components/home/Hero";
import WhatWeDo from "../components/home/WhatWeDo";
import WhyChoose from "../components/home/WhyChoose";
import FaqSection from "../components/ui/FaqSection";
import Latest from "../components/home/Latest";
import SectionHeading from "../components/ui/SectionHeading";
import ServiceCard from "../components/ui/ServiceCard";
import CTASection from "../components/ui/CTASection";
import { services } from "../config/services";
import { fetchFeaturedProjects, fetchLatestPosts } from "../services/content";
import { pageMeta } from "../utils/meta";

export const meta = () => [{ "script:ld+json": { "@context": "https://schema.org", "@type": "Organization", name: site.name, email: site.email, telephone: site.phone.replace(/\s/g, ""), ...(import.meta.env.VITE_SITE_URL && { url: import.meta.env.VITE_SITE_URL }) } }, ...pageMeta("Digital marketing, web and app development", "SEO, PPC, social media, reputation management, web and app development for businesses in India and abroad.", "/")];

export async function loader() {
  const [posts, projects] = await Promise.all([fetchLatestPosts(), fetchFeaturedProjects()]);
  return { posts, projects };
}

const steps = [
  ["Understand requirements", "Your goals, customers and constraints."],
  ["Research and planning", "Market, competitors, keywords and scope."],
  ["Strategy and design", "The plan, messaging and interface."],
  ["Development or campaign execution", "We build the product or launch the campaign."],
  ["Testing and optimization", "We check what works and fix what doesn’t."],
  ["Ongoing improvement", "Regular reviews and next priorities."],
];

export default function Home({ loaderData }) {
  return (<div className="home-bg">
    <BubbleField variant="home" />
    <Hero />

    <WhatWeDo />

    <section className="bg-slate-50 py-20">
      <div className="wrap">
        <SectionHeading title="Our services">Digital marketing first, with development when your growth needs it.</SectionHeading>
        {[["marketing", "Digital marketing", "lg:grid-cols-4"], ["development", "Development", "lg:grid-cols-2"]].map(([group, label, cols]) => (
          <div key={group} className="mt-10">
            <p className="mb-4 font-bold">{label}</p>
            <ul className={`grid gap-5 sm:grid-cols-2 ${cols}`}>
              {services.filter((s) => s.group === group).map((s) => <ServiceCard key={s.slug} service={s} />)}
            </ul>
          </div>
        ))}
      </div>
    </section>

    <WhyChoose />

    <section className="aurora bg-navy py-20 text-white">
      <div className="wrap">
        <SectionHeading title="How we work" />
        <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map(([t, d], i) => (
            <li key={t} className="border-t border-white/20 pt-5">
              <span aria-hidden="true" className="text-3xl font-extrabold text-cyan">{i + 1}</span>
              <h3 className="mt-2 text-lg font-bold">{t}</h3>
              <p className="mt-2 text-slate-300">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <Latest title="Featured projects" intro="Selected work, shared with client permission." items={loaderData.projects} empty="Project case studies will appear here once they are ready to share." />
    <Latest title="Latest from the blog" items={loaderData.posts} empty="No articles have been published yet." className="bg-slate-50" />
    <FaqSection />
    <CTASection title="Have a project in mind? Let’s talk it through." label="Discuss your project" />
  </div>);
}
