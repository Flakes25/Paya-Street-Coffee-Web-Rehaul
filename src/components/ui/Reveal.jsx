import { useEffect, useRef, useState } from "react";

// Fades and slides content in the first time it scrolls into view.
export default function Reveal({ children, className = "" }) {
  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(() => typeof IntersectionObserver === "undefined");

  useEffect(() => {
    const element = elementRef.current;
    if (isVisible || !element) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <div ref={elementRef} className={`reveal ${isVisible ? "is-visible" : ""} ${className}`.trim()}>
      {children}
    </div>
  );
}