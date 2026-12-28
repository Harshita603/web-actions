import { Link } from "react-router";
import { api } from "../../services/api";
import Button from "../../components/ui/Button";
import List from "./list";
import { day, useLoad } from "./shared";

export default function Blogs() {
  const stats = useLoad("/admin/stats");
  return (
    <List title="Blogs" path="/admin/blogs" nameOf={(b) => b.title} action={<Button to="/admin/blogs/new">New blog</Button>}
      head={["Title", "Category", "Status", "Created", "Actions"]}
      filters={[["category", "Category", stats.body?.data.categories || []], ["status", "Status", ["published", "draft"]]]}
      row={(b, run, remove) => {
        const next = b.status === "published" ? "draft" : "published";
        return (<>
          <td>{b.title}</td><td>{b.category}</td><td>{b.status}</td><td>{day(b.createdAt)}</td>
          <td className="space-x-3 whitespace-nowrap">
            <Link className="text-blue-strong underline" to={`/admin/blogs/${b._id}`}>Edit</Link>
            <button type="button" className="underline" onClick={() => run(api.patch(`/admin/blogs/${b._id}/status`, { status: next }), next === "draft" ? "Unpublished" : "Published")}>{next === "draft" ? "Unpublish" : "Publish"}</button>
            <button type="button" className="text-red-700 underline" onClick={remove}>Delete</button>
          </td>
        </>);
      }} />
  );
}
