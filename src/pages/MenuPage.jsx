import PageHeader from "../components/ui/PageHeader";
import usePageTitle from "../hooks/usePageTitle";

export default function MenuPage() {
  usePageTitle("Menu");

  return <PageHeader eyebrow="Menu" title="Our Menu" subtitle="Menu page coming soon." />;
}