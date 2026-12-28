import SectionHeading from "./SectionHeading";

export const PageIntro = ({ title, children }) => (
  <div className="wrap py-16"><SectionHeading as="h1" title={title}>{children}</SectionHeading></div>
);
