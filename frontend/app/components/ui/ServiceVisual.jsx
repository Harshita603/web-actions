const box = "rounded-xl bg-white p-4 text-navy";
const bar = (w, tone = "bg-slate-200") => <span className={`block h-2 rounded ${tone} ${w}`} />;
const labels = (list, className, item) => <ul className={className}>{list.map((t, i) => <li key={t} className={item(i)}>{t}</li>)}</ul>;

const visuals = {
  seo: () => (<div className={`${box} space-y-4`}>
    <p className="rounded-full border px-4 py-2 text-sm">what your customer searches</p>
    {["Your page", "Another result", "Another result"].map((t, i) => <div key={i} className={`space-y-2 rounded-lg p-3 ${i ? "" : "border-2 border-cyan"}`}><p className="text-sm font-bold text-blue-strong">{t}</p>{bar("w-full")}{bar("w-2/3")}</div>)}
  </div>),
  ppc: () => labels(["Ad shown", "Click", "Landing page", "Enquiry or sale"], "space-y-2 text-center font-bold", (i) => `mx-auto rounded-lg py-4 ${["w-full bg-white text-navy", "w-5/6 bg-slate-200 text-navy", "w-2/3 bg-blue-strong", "w-1/2 bg-orange text-navy"][i]}`),
  smo: () => labels(["Tip", "", "Story", "", "Reel", "", "", "Offer", "", "Q&A", "", "Post"], "grid grid-cols-4 gap-2", (i) => `flex aspect-square items-center justify-center rounded-lg text-sm font-bold ${i % 2 ? "bg-white/10" : "bg-white text-navy"} ${i === 4 ? "!bg-cyan" : ""}`),
  orm: () => labels(["Listen", "Understand", "Respond", "Improve"], "grid grid-cols-2 gap-4 text-center font-bold", (i) => `flex aspect-square items-center justify-center rounded-full border-4 ${["border-cyan", "border-blue", "border-orange", "border-white"][i]}`),
  "web-development": () => (<div className={`${box} space-y-3`}>
    <div className="flex gap-1">{bar("w-2", "bg-orange")}{bar("w-2", "bg-cyan")}{bar("w-2", "bg-blue")}</div>
    <div className="brand-line h-24 rounded-lg" />
    <div className="grid grid-cols-3 gap-3">{[1, 2, 3].map((n) => <div key={n} className="space-y-2 rounded border p-2">{bar("w-full")}{bar("w-1/2")}</div>)}</div>
  </div>),
  "app-development": () => (<div className="flex justify-center gap-4">
    {["Browse", "Book"].map((t, i) => <div key={t} className={`${box} w-36 space-y-3 !rounded-3xl border-4 border-cyan ${i ? "mt-10" : ""}`}><p className="font-bold">{t}</p><div className="brand-line h-20 rounded-lg" />{bar("w-full")}{bar("w-2/3")}<span className="block h-8 rounded-lg bg-blue-strong" /></div>)}
  </div>),
};

export default function ServiceVisual({ slug }) {
  const Visual = visuals[slug];
  return <div aria-hidden="true" className="mx-auto w-full max-w-sm"><Visual /></div>;
}
