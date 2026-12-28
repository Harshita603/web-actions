import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

// One answer open at a time; height animates with CSS only.
export default function Accordion({ items }) {
  const [open, setOpen] = useState(-1);
  const base = useId();
  return (
    <div className="space-y-3">
      {items.map(({ q, a, tag }, i) => {
        const on = open === i;
        return (
          <div key={q} className={`glass rounded-xl transition ${on ? "!border-cyan/60" : ""}`}>
            <h3>
              <button type="button" aria-expanded={on} aria-controls={`${base}-${i}`} onClick={() => setOpen(on ? -1 : i)} className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left text-lg font-bold">
                <span>{tag && <span className="mb-1 block text-xs font-semibold tracking-wide text-cyan uppercase">{tag}</span>}{q}</span>
                <ChevronDown aria-hidden="true" className={`size-5 shrink-0 text-cyan transition-transform duration-300 ${on ? "rotate-180" : ""}`} />
              </button>
            </h3>
            <div id={`${base}-${i}`} inert={!on} className={`grid transition-[grid-template-rows] duration-300 ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden"><p className="px-5 pb-5 text-grey">{a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
