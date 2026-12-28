import SectionHeading from "../ui/SectionHeading";
import { NetworkVisual } from "./Visuals";
import { site } from "../../config/site";

const hl = (t) => <strong className="font-semibold text-cyan">{t}</strong>;

export default function WhatWeDo() {
  return (
    <section className="py-20">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading title="What We Do" />
          <div className="mt-6 space-y-4 text-lg text-grey">
            <p>At {site.name}, we help businesses build a stronger {hl("digital presence")} and achieve sustainable online growth. We combine strategic {hl("digital marketing")} with modern {hl("web and app development")} to create solutions that connect businesses with their audiences.</p>
            <p>From improving {hl("search engine visibility")} and managing paid advertising campaigns to building powerful websites and applications, we focus on delivering practical digital solutions. Our approach combines creativity, technology and data-driven strategies to help businesses move forward in the digital world.</p>
          </div>
        </div>
        <NetworkVisual />
      </div>
    </section>
  );
}
