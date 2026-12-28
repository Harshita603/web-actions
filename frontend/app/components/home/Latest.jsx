import { Link } from "react-router";
import SectionHeading from "../ui/SectionHeading";

export default function Latest({ title, intro, items, empty, className = "" }) {
  return (
    <section className={`py-20 ${className}`}>
      <div className="wrap">
        <SectionHeading title={title}>{intro}</SectionHeading>
        {items?.length ? (
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {items.map((item) => (
              <li key={item.slug} className="rounded-xl border border-slate-200 bg-white p-6">
                <h3 className="text-lg font-bold break-words">{item.excerpt ? <Link className="hover:text-blue-strong" to={`/blog/${item.slug}`}>{item.title}</Link> : item.title}</h3>
                <p className="mt-3 text-grey break-words">{item.excerpt || item.summary}</p>
                <p className="mt-4 text-sm font-semibold">
                  {item.service || <time dateTime={item.publishedAt}>{new Date(item.publishedAt).toLocaleDateString("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" })}</time>}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p role="status" className="mt-8 rounded-xl border border-dashed border-slate-300 p-8 text-grey">
            {items ? empty : "This section could not be loaded. Please try again later."}
          </p>
        )}
      </div>
    </section>
  );
}
