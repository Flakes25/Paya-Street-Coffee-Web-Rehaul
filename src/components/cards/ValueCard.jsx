export default function ValueCard({ value }) {
  return (
    <article className="card h-100 border-0 shadow-sm p-4">
      <svg
        width="40"
        height="40"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#2e6b4f"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="mb-3"
        aria-hidden="true"
      >
        <path d={value.iconPath} />
      </svg>
      <h3 className="h5">{value.title}</h3>
      <p className="text-body-secondary mb-0">{value.description}</p>
    </article>
  );
}