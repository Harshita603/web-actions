export default function SectionHeading({ title, children, as: Tag = "h2" }) {
  return (
    <div className="max-w-2xl">
      <span aria-hidden="true" className="mb-4 block h-1 w-8 rounded bg-orange" />
      <Tag className={`font-extrabold ${Tag === "h1" ? "text-4xl sm:text-5xl" : "text-2xl sm:text-3xl"}`}>{title}</Tag>
      {children && <p className="mt-4 text-lg text-grey">{children}</p>}
    </div>
  );
}
