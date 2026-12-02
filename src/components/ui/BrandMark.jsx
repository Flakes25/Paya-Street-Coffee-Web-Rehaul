export default function BrandMark({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Paya St. Coffee logo">
      <rect width="64" height="64" rx="14" fill="#2e6b4f" />
      <path d="M18 24h26l-3 24a4 4 0 0 1-4 3.5H25a4 4 0 0 1-4-3.5z" fill="#fff" />
      <path d="M44 28h3a5 5 0 0 1 0 10h-4" fill="none" stroke="#fff" strokeWidth="3" />
    </svg>
  );
}