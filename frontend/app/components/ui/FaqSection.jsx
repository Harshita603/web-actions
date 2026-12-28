import Accordion from "./Accordion";
import BubbleField from "./Bubbles";
import SectionHeading from "./SectionHeading";
import { faqs } from "../../config/faqs";

export default function FaqSection() {
  return (
    <section className="aurora bg-navy py-20">
      <BubbleField variant="faq" />
      <div className="wrap grid gap-10 lg:grid-cols-[2fr_3fr]">
        <SectionHeading title="Frequently asked questions">Straight answers about our services, location and way of working.</SectionHeading>
        <Accordion items={faqs.map(([q, a]) => ({ q, a }))} />
      </div>
    </section>
  );
}
