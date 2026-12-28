import { Link } from "react-router";

const base = "inline-flex items-center justify-center rounded-lg px-5 py-3 font-semibold transition duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60";
const variants = {
  primary: "bg-blue-strong text-white shadow-soft hover:bg-[#1752ad]",
  secondary: "border border-slate-300 bg-white text-navy hover:border-blue-strong hover:text-blue-strong",
};

// Renders a router link (to), a plain link (href) or a button.
export default function Button({ to, href, variant = "primary", className = "", ...props }) {
  const classes = `${base} ${variants[variant]} ${className}`;
  if (to) return <Link to={to} className={classes} {...props} />;
  if (href) return <a href={href} className={classes} {...props} />;
  return <button type="button" className={classes} {...props} />;
}
