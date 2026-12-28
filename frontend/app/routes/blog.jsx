import { site } from "../config/site";
import { Form, Link } from "react-router";
import PostCard from "../components/ui/PostCard";
import Button from "../components/ui/Button";
import { fetchBlog } from "../services/content";
import { pageMeta } from "../utils/meta";

export async function loader({ request }) {
  const url = new URL(request.url);
  const query = { q: url.searchParams.get("q") || "", category: url.searchParams.get("category") || "", page: Math.max(1, Math.floor(Number(url.searchParams.get("page")) || 1)) };
  try {
    return { query, result: await fetchBlog(query) };
  } catch {
    return { query, result: null };
  }
}

const href = ({ q, category }, changes) => {
  const next = Object.entries({ q, category, ...changes }).filter(([k, v]) => v && !(k === "page" && v === 1));
  return next.length ? `/blog?${new URLSearchParams(next)}` : "/blog";
};

export const meta = ({ loaderData }) => {
  const { q, category, page } = loaderData?.query || {};
  const tags = pageMeta(page > 1 ? `Blog, page ${page}` : "Blog", `Articles on digital marketing, web and app development from ${site.name}.`, page > 1 ? `/blog?page=${page}` : "/blog");
  return q || category ? [...tags, { name: "robots", content: "noindex, follow" }] : tags;
};

export default function Blog({ loaderData: { query, result } }) {
  const posts = result?.data || [];
  const filtered = query.q || query.category;
  const featured = !filtered && query.page === 1 ? posts[0] : null;
  const rest = featured ? posts.slice(1) : posts;
  const chip = (active) => `rounded-full border px-4 py-2 text-sm font-semibold ${active ? "border-navy bg-navy text-white" : "border-slate-300"}`;

  return (<>
    <section className="aurora bg-navy py-16 text-white">
      <div className="wrap">
        <h1 className="text-4xl font-extrabold sm:text-5xl">Ideas for growing online</h1>
        <p className="mt-4 max-w-xl text-lg text-slate-300">Articles on search, advertising, reputation and building for the web and mobile.</p>
        <Form action="/blog" role="search" className="mt-8 flex max-w-xl flex-wrap gap-3">
          {query.category && <input type="hidden" name="category" value={query.category} />}
          <label htmlFor="q" className="sr-only">Search articles</label>
          <input key={query.q} id="q" name="q" type="search" maxLength="80" defaultValue={query.q} placeholder="Search articles" className="min-w-0 grow rounded-lg bg-white px-4 py-3 text-navy" />
          <Button type="submit">Search</Button>
        </Form>
      </div>
    </section>

    <div className="tone-white"><div className="wrap py-12">
      {!result ? (
        <div role="alert"><p className="mb-4">Articles could not be loaded.</p><Button href={href(query, { page: query.page })}>Try again</Button></div>
      ) : (<>
        {result.categories.length > 0 && (
          <nav aria-label="Categories" className="mb-10 flex flex-wrap gap-2">
            {["", ...result.categories].map((c) => <Link key={c} to={href(query, { category: c })} aria-current={query.category === c ? "true" : undefined} className={chip(query.category === c)}>{c || "All"}</Link>)}
          </nav>
        )}
        {posts.length === 0 && (
          <div role="status" className="rounded-xl border border-dashed border-slate-300 p-8">
            <p>{filtered ? "No articles match your search or filter." : query.page > 1 ? "There are no articles on this page." : "No articles have been published yet."}</p>
            {(filtered || query.page > 1) && <Link to="/blog" className="mt-3 inline-block text-blue-strong underline">Show all articles</Link>}
          </div>
        )}
        {featured && <div className="mb-8"><PostCard post={featured} featured /></div>}
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{rest.map((p) => <li key={p.slug}><PostCard post={p} /></li>)}</ul>
        {result.pages > 1 && (
          <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-4">
            {query.page > 1 && <Button variant="secondary" to={href(query, { page: query.page - 1 })}>Previous</Button>}
            <span>Page {query.page} of {result.pages}</span>
            {query.page < result.pages && <Button variant="secondary" to={href(query, { page: query.page + 1 })}>Next</Button>}
          </nav>
        )}
      </>)}
    </div></div>
  </>);
}
