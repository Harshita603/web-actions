import { Link } from "react-router";
import { site } from "../../config/site";

export default function Logo({ onDark = false }) {
  return (
    <Link to="/" className="flex items-center gap-3">
      <span className={onDark ? "keep-light rounded-lg bg-white p-2" : ""}><img src="/logo-mark.png" alt="" width="60" height="36" /></span>
      <span className="leading-tight">
        <strong className="block text-lg font-extrabold">{site.name}</strong>
        <span className={`text-xs ${onDark ? "text-slate-300" : "text-grey"}`}>{site.subtitle}</span>
      </span>
    </Link>
  );
}
