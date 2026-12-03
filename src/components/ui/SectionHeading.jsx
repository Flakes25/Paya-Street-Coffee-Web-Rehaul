import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, subtitle, align = "center" }) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-start";

  return (
    <Reveal>
      <div className={`mb-4 mb-md-5 ${alignClass}`} style={{ maxWidth: "42rem" }}>
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h2 className="display-6 fw-bold mb-2">{title}</h2>
        {subtitle && <p className="lead text-body-secondary mb-0">{subtitle}</p>}
      </div>
    </Reveal>
  );
}