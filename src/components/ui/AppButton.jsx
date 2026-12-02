import { Link } from "react-router-dom";

// Renders a router link (to), an external/mail link (href) or a button.
export default function AppButton({
  children,
  to,
  href,
  variant = "primary",
  size,
  isOutline = false,
  className = "",
  ...rest
}) {
  const classes = [
    "btn",
    isOutline ? `btn-outline-${variant}` : `btn-${variant}`,
    size ? `btn-${size}` : "",
    "rounded-pill px-4",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    const isWebLink = href.startsWith("http");
    const linkProps = isWebLink ? { target: "_blank", rel: "noopener noreferrer" } : {};
    return (
      <a href={href} className={classes} {...linkProps} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}