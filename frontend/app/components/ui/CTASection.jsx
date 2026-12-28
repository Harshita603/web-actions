import Button from "./Button";

export default function CTASection({ title = "Tell us what you want to improve", label = "Contact us", to = "/contact" }) {
  return (
    <section className="cta-band text-white">
      <span aria-hidden="true" className="brand-line block h-1" />
      <div className="wrap flex flex-wrap items-center justify-between gap-6 py-14">
        <h2 className="text-2xl font-extrabold sm:text-3xl">{title}</h2>
        <Button to={to}>{label}</Button>
      </div>
    </section>
  );
}
