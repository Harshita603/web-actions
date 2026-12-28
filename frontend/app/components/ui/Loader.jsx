export default function Loader({ label = "Loading" }) {
  return (
    <div role="status" className="flex items-center justify-center gap-3 py-10 text-grey">
      <span aria-hidden="true" className="size-6 animate-spin rounded-full border-2 border-slate-200 border-t-blue-strong" />
      {label}
    </div>
  );
}
