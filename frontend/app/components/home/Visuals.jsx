import { site } from "../../config/site";

const spark = [["#22d3ee", "M0 24L12 18L24 20L36 10L48 12L60 4"], ["#7ab8ff", "M0 20L12 22L24 12L36 16L48 6L60 8"], ["#f08030", "M0 22L12 16L24 18L36 12L48 14L60 6"]];

// Dashboard-style graphic. Shapes only: it carries no figures, so nothing implies real results.
export function DashboardVisual() {
  return (
    <figure>
        <div className="glass rounded-2xl p-4 backdrop-blur-md sm:p-5" role="img" aria-label="Illustration of a marketing dashboard with charts">
          <div aria-hidden="true">
            <div className="mb-4 flex gap-1.5"><i className="size-2.5 rounded-full bg-orange" /><i className="size-2.5 rounded-full bg-cyan" /><i className="size-2.5 rounded-full bg-blue" /></div>
            <div className="grid grid-cols-3 gap-3">
              {spark.map(([c, d]) => (
                <div key={c} className="rounded-xl border border-white/10 p-3"><div className="mb-2 h-1.5 w-10 rounded bg-white/25" />
                  <svg viewBox="0 0 60 28" className="h-8 w-full"><path d={d} pathLength="1" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" className="draw" /></svg></div>
              ))}
            </div>
            <svg viewBox="0 0 300 120" className="mt-3 w-full rounded-xl border border-white/10">
              <defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#347ff0" stopOpacity=".5" /><stop offset="1" stopColor="#347ff0" stopOpacity="0" /></linearGradient></defs>
              {[30, 60, 90].map((y) => <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#fff" strokeOpacity=".08" />)}
              <path d="M0 100C40 90 60 60 100 70S160 30 200 45 260 15 300 10V120H0Z" fill="url(#area)" />
              <path d="M0 100C40 90 60 60 100 70S160 30 200 45 260 15 300 10" pathLength="1" fill="none" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" className="draw" />
            </svg>
            <div className="mt-3 grid grid-cols-[2fr_1fr] gap-3">
              <svg viewBox="0 0 100 50" className="w-full rounded-xl border border-white/10">
                {[18, 30, 24, 38, 46].map((h, i) => <rect key={i} x={8 + i * 18} y={50 - h} width="10" height={h} rx="2" fill={i % 2 ? "#22d3ee" : "#347ff0"} className="grow" />)}
              </svg>
              <svg viewBox="0 0 60 60" className="w-full rounded-xl border border-white/10"><circle cx="30" cy="30" r="20" fill="none" stroke="#fff" strokeOpacity=".12" strokeWidth="7" />
                <circle cx="30" cy="30" r="20" pathLength="1" fill="none" stroke="#f08030" strokeWidth="7" strokeLinecap="round" transform="rotate(-90 30 30)" className="draw-ring" /></svg>
            </div>
          </div>
        </div>
        <figcaption className="mt-2 text-xs text-grey">Illustration only. It does not show real data.</figcaption>
      </figure>
  );
}

const nodes = [["SEO", 180, 40], ["PPC", 300, 110], ["SMO", 300, 220], ["ORM", 180, 270], ["Web", 60, 220], ["Apps", 60, 110]];
export function NetworkVisual() {
  return (
    <svg viewBox="0 0 360 310" className="mx-auto w-full max-w-md" role="img" aria-label={`${site.name} connects marketing, web and app services`}>
      {nodes.map(([n, x, y]) => <line key={n} x1="180" y1="155" x2={x} y2={y} stroke="#22d3ee" strokeOpacity=".6" className="flow" />)}
      {nodes.map(([n, x, y], i) => (
        <g key={n}><circle cx={x} cy={y} r="26" fill="#071a2e" stroke={i < 4 ? "#22d3ee" : "#f08030"} strokeWidth="1.5" /><circle cx={x} cy={y} r="26" fill="none" stroke={i < 4 ? "#22d3ee" : "#f08030"} className="pulse" style={{ animationDelay: `${i * 0.4}s` }} /><text x={x} y={y + 4} textAnchor="middle" fill="#e8f0fb" fontSize="12" fontWeight="700">{n}</text></g>
      ))}
      <circle cx="180" cy="155" r="38" fill="#1f66d1" /><circle cx="180" cy="155" r="38" fill="none" stroke="#7ab8ff" className="pulse" />
      <text x="180" y="152" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">{site.name.split(" ")[0]}</text><text x="180" y="166" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">{site.name.split(" ")[1]}</text>
    </svg>
  );
}
