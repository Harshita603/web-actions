import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import { api } from "../../services/api";
import Button from "../../components/ui/Button";
import { Confirm, errorText, Pending, Table, useLoad } from "./shared";

export default function List({ title, path, head, filters, row, nameOf, action }) {
  const [query, setQuery] = useState({ q: "", page: 1 });
  const [doomed, setDoomed] = useState(null);
  const { notify } = useOutletContext();
  const s = useLoad(path, query);
  useEffect(() => {
    if (s.body && !s.body.data.length && query.page > 1) setQuery((q) => ({ ...q, page: q.page - 1 }));
  }, [s.body]);
  const run = (request, message) => request.then(() => { notify(message); s.reload(); }).catch((e) => notify(errorText(e), true));
  const set = (key, value) => setQuery({ ...query, [key]: value, page: 1 });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-3xl font-extrabold">{title}</h1>{action}</div>
      <div className="grid gap-3 sm:grid-cols-3">
        <input className="input" type="search" aria-label="Search" placeholder="Search" maxLength="80" value={query.q} onChange={(e) => set("q", e.target.value)} />
        {filters.map(([key, label, options]) => (
          <select key={key} className="input" aria-label={label} value={query[key] || ""} onChange={(e) => set(key, e.target.value)}>
            <option value="">{label}: all</option>
            {options.map((o) => <option key={o}>{o}</option>)}
          </select>
        ))}
      </div>
      {!s.body ? <Pending {...s} /> : (<>
        <Table head={head}>{s.body.data.map((item) => <tr key={item._id}>{row(item, run, () => setDoomed(item))}</tr>)}</Table>
        {s.body.total === 0 && <p role="status">Nothing found.</p>}
        <div className="flex items-center gap-3">
          <Button variant="secondary" disabled={query.page <= 1} onClick={() => setQuery({ ...query, page: query.page - 1 })}>Previous</Button>
          <span>Page {query.page} of {Math.max(1, Math.ceil(s.body.total / 20))}</span>
          <Button variant="secondary" disabled={query.page * 20 >= s.body.total} onClick={() => setQuery({ ...query, page: query.page + 1 })}>Next</Button>
        </div>
      </>)}
      <Confirm title={doomed && nameOf(doomed)} onCancel={() => setDoomed(null)} onConfirm={() => { run(api.delete(`${path}/${doomed._id}`), "Deleted"); setDoomed(null); }} />
    </div>
  );
}
