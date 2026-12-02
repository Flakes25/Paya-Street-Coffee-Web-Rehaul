import PageHeader from "../components/ui/PageHeader";
import usePageTitle from "../hooks/usePageTitle";

export default function EventsPage() {
  usePageTitle("Events");

  return <PageHeader eyebrow="Events & Pop-ups" title="Events" subtitle="Events page coming soon." />;
}