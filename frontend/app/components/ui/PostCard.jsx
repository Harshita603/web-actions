import { Link } from "react-router";

const sized = (url, w) => (url.startsWith("https://res.cloudinary.com/") ? url.replace("/upload/", `/upload/f_auto,q_auto,c_limit,w_${w}/`) : url);

export const Cover = ({ image, width = 640, eager = false, className = "" }) =>
  image?.url ? (
    <img src={sized(image.url, width)} alt={image.alt} width="16" height="9" loading={eager ? "eager" : "lazy"} className={`aspect-video h-auto w-full object-cover transition-transform duration-700 group-hover:scale-105 ${className}`} />
  ) : (
    <div aria-hidden="true" className={`grid aspect-video w-full place-items-center bg-navy ${className}`}><img src="/logo-mark.png" alt="" width="120" height="72" className="rounded-lg bg-white p-3" /></div>
  );

export const Byline = ({ post }) => (
  <p className="text-sm text-grey">
    By {post.author} on <time dateTime={post.publishedAt}>{new Date(post.publishedAt).toLocaleDateString("en-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" })}</time>
  </p>
);

export default function PostCard({ post, featured = false, as: Title = "h2" }) {
  return (
    <article className={`group overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:shadow-soft ${featured ? "grid md:grid-cols-2" : "flex h-full flex-col"}`}>
      <Cover image={post.coverImage} width={featured ? 960 : 640} eager={featured} className={featured ? "md:h-full" : ""} />
      <div className="flex grow flex-col items-start gap-3 p-6">
        <p className="text-sm font-bold text-blue-strong">{post.category}</p>
        <Title className={`font-extrabold break-words ${featured ? "text-3xl" : "text-xl"}`}>{post.title}</Title>
        <p className="grow text-grey">{post.excerpt}</p>
        <Byline post={post} />
        <Link to={`/blog/${post.slug}`} className="font-semibold text-blue-strong underline">Read more<span className="sr-only">: {post.title}</span></Link>
      </div>
    </article>
  );
}
