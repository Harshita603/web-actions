import { site } from "../../config/site";
import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "../../services/api";
import Loader from "../../components/ui/Loader";
import Button from "../../components/ui/Button";

export const adminMeta = () => [{ title: `Admin | ${site.name}` }, { name: "robots", content: "noindex, nofollow" }];
export const day = (d) => new Date(d).toLocaleDateString("en-IN", { dateStyle: "medium" });
export const errorText = (e) => e.response?.data?.errors?.map((x) => `${x.field}: ${x.message}`).join("; ") || e.userMessage;

export function useLoad(path, params) {
  const [state, setState] = useState({});
  const key = JSON.stringify(params);
  const latest = useRef(0);
  const reload = useCallback(() => {
    const id = ++latest.current;
    api.get(path, { params: key && JSON.parse(key) })
      .then((r) => id === latest.current && setState({ body: r.data }))
      .catch((e) => {
        if (e.response?.status === 401) window.location.assign("/admin/login");
        else if (id === latest.current) setState({ error: errorText(e) });
      });
  }, [path, key]);
  useEffect(reload, [reload]);
  return { ...state, reload };
}

export const Pending = ({ error, reload }) =>
  error ? <div role="alert"><p className="mb-3">{error}</p><Button onClick={reload}>Try again</Button></div> : <Loader />;

export function Confirm({ title, onCancel, onConfirm }) {
  const ref = useRef(null);
  useEffect(() => { if (title) ref.current.showModal(); else ref.current.close(); }, [title]);
  return (
    <dialog ref={ref} onClose={onCancel} className="m-auto w-[min(26rem,90vw)] rounded-xl p-6 text-navy backdrop:bg-navy/60">
      <p className="font-bold break-words">Delete “{title}”? This cannot be undone.</p>
      <div className="mt-5 flex justify-end gap-3">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button className="!bg-red-700" onClick={onConfirm}>Delete</Button>
      </div>
    </dialog>
  );
}

export const Table = ({ head, children }) => (
  <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
    <table className="w-full min-w-xl text-left text-sm [&_td]:p-3 [&_th]:p-3 [&_tbody_tr]:border-t [&_tbody_tr]:border-slate-200">
      <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
      <tbody>{children}</tbody>
    </table>
  </div>
);
