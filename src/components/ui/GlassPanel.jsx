export default function GlassPanel({ children, className = "", variant = "light", ...rest }) {
  const variantClass = variant === "dark" ? "glass glass-dark" : "glass";

  return (
    <div className={`${variantClass} ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
}