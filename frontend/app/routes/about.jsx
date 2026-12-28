import { motion, MotionConfig } from "framer-motion";
import { Megaphone, Code2, Smartphone, MapPin, Target, Rocket, Lightbulb, Eye, BadgeCheck, Smile, RefreshCw, ShieldCheck, Layers, Gauge, MessageSquareText, Ban } from "lucide-react";
import SectionHeading from "../components/ui/SectionHeading";
import ServiceCard from "../components/ui/ServiceCard";
import CTASection from "../components/ui/CTASection";
import { NetworkVisual } from "../components/home/Visuals";
import { services } from "../config/services";
import { pageMeta } from "../utils/meta";
import { site } from "../config/site";

export const meta = () => pageMeta("About Us", `${site.name} is a digital solutions company in Mohali, Punjab, India, offering digital marketing, web development and app development.`, "/about");

const layers = [[Megaphone, "Digital marketing", "glass", "sm:mr-16"], [Code2, "Web development", "bg-blue-strong", "sm:mx-8"], [Smartphone, "App development", "glass !border-cyan/60", "sm:ml-16"]];
const values = [[Lightbulb, "Innovation", "We try better methods and keep the ones that prove useful."], [Eye, "Transparency", "We are open about scope, progress and limits."], [BadgeCheck, "Quality", "We review and test work before handing it over."], [Smile, "Client satisfaction", "We listen, and treat your feedback as part of the job."], [RefreshCw, "Continuous improvement", "Each review should lead to a better next step."], [ShieldCheck, "Accountability", "We own what we agree to deliver."]];
const approach = [["Understand", "We ask about your business, customers, goals, budget and what you have tried."], ["Plan", "We set out the scope, priorities, timeline and how progress will be measured."], ["Execute", "We build or launch in manageable stages and share progress for your feedback."], ["Improve", "We study the data and user feedback, then agree what to change."]];
const reasons = [[Layers, "Marketing and development together", "Your campaigns and your website or app can be planned as one."], [Gauge, "Scope that fits your stage", "Start with one service and add others when they are useful."], [MessageSquareText, "Plain-language updates", "Reports explain what happened and what we suggest, without jargon."], [Ban, "No guaranteed-ranking promises", "Search and ad platforms change, so we commit to work and honest reporting."]];

const Card = ({ Icon, title, text }) => (
  <li className="glass group rounded-xl p-6 transition hover:-translate-y-1 hover:border-cyan/60 hover:shadow-[0_0_30px_-8px_rgb(0_176_208/0.5)]">
    <Icon aria-hidden="true" className="mb-4 size-8 text-cyan transition group-hover:scale-110" /><h3 className="text-lg font-bold">{title}</h3><p className="mt-2 text-grey">{text}</p>
  </li>
);

export default function About() {
  return (<>
    <section className="aurora bg-navy text-white">
      <div className="wrap grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <h1 className="text-4xl font-extrabold sm:text-6xl">About <span className="text-gradient">{site.name}</span></h1>
          <p className="mt-6 max-w-xl text-lg text-grey">We bring marketing and technology together to help businesses be found, be trusted and serve their customers online.</p>
        </div>
        <MotionConfig reducedMotion="user">
          <ul aria-label="Our three disciplines" className="space-y-3">
            {layers.map(([Icon, label, tone, offset], i) => (
              <motion.li key={label} initial={{ x: 40 }} animate={{ x: 0 }} transition={{ duration: 0.6, delay: i * 0.12 }} className={`flex items-center gap-4 rounded-2xl p-6 text-lg font-bold ${tone} ${offset}`}><Icon aria-hidden="true" className="size-8 shrink-0" />{label}</motion.li>
            ))}
          </ul>
        </MotionConfig>
      </div>
    </section>

    <section className="py-20">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading title="Who we are" />
          <p className="glass mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 font-semibold"><MapPin aria-hidden="true" className="size-5 text-orange" />Based in Mohali, Punjab, India</p>
          <p className="mt-5 text-lg text-grey">{site.name} is a digital solutions company based in Mohali, Punjab, India, helping businesses strengthen their digital presence through innovative technology and strategic marketing solutions. Our expertise spans digital marketing, web development and app development. We focus on understanding business requirements and delivering solutions that support our clients’ digital objectives.</p>
        </div>
        <NetworkVisual />
      </div>
    </section>

    <div className="wrap grid gap-6 pb-20 lg:grid-cols-[3fr_2fr]">
      <section className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1f66d1] to-[#0b6f8a] p-8 text-white shadow-2xl transition hover:-translate-y-1 sm:p-10">
        <Target aria-hidden="true" className="absolute -right-6 -bottom-6 size-48 text-white/15 transition duration-700 group-hover:rotate-12" />
        <Target aria-hidden="true" className="mb-4 size-10" />
        <h2 className="text-3xl font-extrabold">Our mission</h2>
        <p className="relative mt-4 text-lg">Our mission is to empower businesses with effective digital marketing strategies and innovative technology solutions. We aim to help brands improve their online visibility, connect with their target audiences and build meaningful digital experiences through quality-driven execution and continuous improvement.</p>
      </section>
      <section className="glass group relative overflow-hidden rounded-3xl !border-orange/40 p-8 transition hover:-translate-y-1 sm:p-10">
        <svg aria-hidden="true" viewBox="0 0 120 120" className="absolute right-3 bottom-3 w-28 text-cyan/25"><path d="M10 110L50 70L70 90L110 30" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" className="flow" /><path d="M85 30H110V55" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" /></svg>
        <Rocket aria-hidden="true" className="mb-4 size-10 text-orange" />
        <h2 className="text-3xl font-extrabold">Our vision</h2>
        <p className="relative mt-4 text-grey">Our vision is to become a trusted digital solutions partner for businesses in India and across international markets. We aspire to contribute to the digital success of businesses by combining creativity, technology and strategic thinking to deliver meaningful and sustainable solutions.</p>
      </section>
    </div>

    <section className="aurora bg-navy py-20"><div className="wrap">
      <SectionHeading title="Our core values" />
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{values.map(([Icon, t, d]) => <Card key={t} Icon={Icon} title={t} text={d} />)}</ul>
    </div></section>

    <section className="tone-white py-20"><div className="wrap">
      <SectionHeading title="Our expertise" />
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{services.map((s) => <ServiceCard key={s.slug} service={s} />)}</ul>
    </div></section>

    <section className="py-20"><div className="wrap">
      <SectionHeading title="Our working approach" />
      <ol className="relative mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <span aria-hidden="true" className="brand-line absolute top-5 right-0 left-0 hidden h-0.5 lg:block" />
        {approach.map(([t, d], i) => <li key={t} className="relative"><span className="relative grid size-10 place-items-center rounded-full bg-blue-strong font-extrabold text-white ring-4 ring-[#153b61]">{i + 1}</span><h3 className="mt-4 text-lg font-bold">{t}</h3><p className="mt-2 text-grey">{d}</p></li>)}
      </ol>
    </div></section>

    <section className="bg-slate-50 py-20"><div className="wrap">
      <SectionHeading title={`Why choose ${site.name}`} />
      <ul className="mt-10 grid gap-5 md:grid-cols-2">{reasons.map(([Icon, t, d]) => <Card key={t} Icon={Icon} title={t} text={d} />)}</ul>
    </div></section>

    <CTASection title="What does your business need next?" label="Discuss your requirements" />
  </>);
}
