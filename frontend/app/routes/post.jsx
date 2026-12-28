import Markdown from "react-markdown";
import { data, Link } from "react-router";
import PostCard, { Byline, Cover } from "../components/ui/PostCard";
import { fetchPost } from "../services/content";
import { pageMeta } from "../utils/meta";

export async function loader({ params, request }) {
  try {
    const { data: post, related } = await fetchPost(params.slug);
    const origin = (import.meta.env.VITE_SITE_URL || new URL(request.url).origin).replace(/\/$/, "");
    return { post, related, url: `${origin}/blog/${post.slug}` };
  } catch (error) {
    throw data(null, { status: error.response?.status === 404 ? 404 : 503 });
  }
}

export const meta = ({ loaderData }) => {
  if (!loaderData) return [{ title: "Article unavailable" }];
  const { post, url } = loaderData;
  const image = post.coverImage?.url && new URL(post.coverImage.url, url).href;
  return [
    ...pageMeta(post.seoTitle || post.title, post.metaDescription || post.excerpt, `/blog/${post.slug}`).filter((t) => t.property !== "og:type" && !(image && (t.property === "og:image" || t.name === "twitter:image"))),
    { property: "og:type", content: "article" },
    ...(image ? [{ property: "og:image", content: image }, { name: "twitter:image", content: image }] : []),
    { "script:ld+json": { "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.excerpt, datePublished: post.publishedAt, dateModified: post.updatedAt, author: { "@type": "Person", name: post.author }, mainEntityOfPage: url, ...(image && { image }) } },
  ];
};

export default function Post({ loaderData: { post, related, url } }) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(post.title);
  const shares = [
    ["LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
    ["X", `https://twitter.com/intent/tweet?url=${u}&text=${t}`],
    ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${u}`],
    ["WhatsApp", `https://wa.me/?text=${t}%20${u}`],
    ["Email", `mailto:?subject=${t}&body=${u}`],
  ];
  return (<>
    <div className="tone-white"><article className="mx-auto max-w-3xl px-5 py-12">
      <Link to="/blog" className="text-blue-strong underline">Back to Blogs</Link>
      <p className="mt-8 font-bold text-blue-strong">{post.category}</p>
      <h1 className="mt-2 mb-4 text-4xl font-extrabold break-words sm:text-5xl">{post.title}</h1>
      <Byline post={post} />
      <Cover image={post.coverImage} width={1280} eager className="my-8 rounded-xl" />
      <div className="article"><Markdown components={{ h1: "h2" }}>{post.content}</Markdown></div>
      <div className="mt-12 border-t border-slate-200 pt-6">
        <h2 className="font-bold">Share this article</h2>
        <ul className="mt-3 flex flex-wrap gap-4">
          {shares.map(([name, link]) => <li key={name}><a className="text-blue-strong underline" href={link} target="_blank" rel="noopener noreferrer">{name}</a></li>)}
        </ul>
      </div>
    </article></div>
    {related.length > 0 && (
      <section aria-label="Related articles" className="bg-slate-50 py-12">
        <div className="wrap">
          <h2 className="mb-6 text-2xl font-extrabold">Related articles</h2>
          <ul className="grid gap-6 md:grid-cols-3">{related.map((p) => <li key={p.slug}><PostCard post={p} as="h3" /></li>)}</ul>
        </div>
      </section>
    )}
  </>);
}
