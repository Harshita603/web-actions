import { site } from "../../config/site";
import { useEffect, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router";
import { api } from "../../services/api";
import { adminMeta as meta, Pending, useLoad } from "./shared";
export { meta };

export default function AdminLayout() {
  const me = useLoad("/auth/me");
  const [note, setNote] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    if (!note) return;
    const timer = setTimeout(() => setNote(null), 6000);
    return () => clearTimeout(timer);
  }, [note]);

  if (!me.body) return <main className="p-8"><Pending {...me} /></main>;
  const user = me.body.data;
  const notify = (text, bad) => setNote({ text, bad });
  const logout = () => api.post("/auth/logout").then(() => navigate("/admin/login")).catch((e) => notify(e.userMessage, true));
  const link = ({ isActive }) => `block rounded-lg px-3 py-2 ${isActive ? "bg-blue-strong" : "hover:bg-white/10"}`;

  return (
    <div className="min-h-dvh bg-slate-50 md:grid md:grid-cols-[15rem_1fr]">
      <aside className="bg-navy p-4 text-white">
        <p className="mb-4 font-extrabold">{site.name} Admin</p>
        <nav aria-label="Admin" className="flex flex-wrap gap-1 md:flex-col">
          <NavLink end to="/admin" className={link}>Dashboard</NavLink>
          <NavLink to="/admin/blogs" className={link}>Blogs</NavLink>
          {user.role === "admin" && <NavLink to="/admin/enquiries" className={link}>Enquiries</NavLink>}
          {user.role === "admin" && <NavLink to="/admin/service-enquiries" className={link}>Service enquiries</NavLink>}
          <button type="button" onClick={logout} className="cursor-pointer rounded-lg px-3 py-2 text-left hover:bg-white/10">Log out</button>
        </nav>
        <p className="mt-4 text-sm break-all text-slate-300">{user.email}</p>
      </aside>
      <main className="min-w-0 p-4 md:p-8"><Outlet context={{ notify, user }} /></main>
      <div aria-live="polite" className="fixed right-4 bottom-4 z-50 max-w-sm">
        {note && <p className={`rounded-lg px-4 py-3 text-white shadow-soft ${note.bad ? "bg-red-700" : "bg-green-700"}`}>{note.text}</p>}
      </div>
    </div>
  );
}
