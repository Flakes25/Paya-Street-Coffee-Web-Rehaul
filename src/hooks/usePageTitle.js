import { useEffect } from "react";

const BRAND_NAME = "Paya St. Coffee";

export default function usePageTitle(pageTitle) {
  useEffect(() => {
    document.title = pageTitle
      ? `${pageTitle} | ${BRAND_NAME}`
      : `${BRAND_NAME} | Have a Nice Day.`;
  }, [pageTitle]);
}