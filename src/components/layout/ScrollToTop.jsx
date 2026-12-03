import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Resets scroll position on route changes, since the SPA never reloads the page.
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}