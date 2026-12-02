export default function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <header className="bg-primary-subtle py-5">
      <div className="container text-center py-lg-3">
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h1 className="display-4 fw-bold mb-3">{title}</h1>
        {subtitle && (
          <p className="lead text-body-secondary mx-auto mb-0" style={{ maxWidth: "40rem" }}>
            {subtitle}
          </p>
        )}
      </div>
    </header>
  );
}