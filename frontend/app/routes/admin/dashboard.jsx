import { Link } from "react-router";
import { day, Pending, Table, useLoad } from "./shared";

export default function Dashboard() {
  const s = useLoad("/admin/stats");
  if (!s.body) return <Pending {...s} />;
  const { blogs, posts, enquiries } = s.body.data;
  const cards = [["Total blogs", blogs.total], ["Published", blogs.published], ["Drafts", blogs.draft], ...(enquiries ? [["Contact enquiries", enquiries.total], ["New enquiries", enquiries.new]] : [])];
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-extrabold">Dashboard</h1>
      <dl className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {cards.map(([label, n]) => <div key={label} className="rounded-xl border border-slate-200 bg-white p-4"><dt className="text-sm text-grey">{label}</dt><dd className="text-3xl font-extrabold">{n}</dd></div>)}
      </dl>
      <section>
        <h2 className="mb-3 font-bold">Recent blog posts</h2>
        <Table head={["Title", "Status", "Created"]}>{posts.map((p) => <tr key={p._id}><td><Link className="text-blue-strong underline" to={`/admin/blogs/${p._id}`}>{p.title}</Link></td><td>{p.status}</td><td>{day(p.createdAt)}</td></tr>)}</Table>
      </section>
      {enquiries && (
        <section>
          <h2 className="mb-3 font-bold">Recent contact enquiries</h2>
          <Table head={["Name", "Service", "Status", "Received"]}>{enquiries.recent.map((e) => <tr key={e._id}><td>{e.name}</td><td>{e.service}</td><td>{e.status}</td><td>{day(e.createdAt)}</td></tr>)}</Table>
        </section>
      )}
    </div>
  );
}
