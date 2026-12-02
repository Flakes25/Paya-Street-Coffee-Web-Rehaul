import PageHeader from "../components/ui/PageHeader";
import usePageTitle from "../hooks/usePageTitle";

export default function AboutPage() {
  usePageTitle("About");

  return <PageHeader eyebrow="About" title="Our Story" subtitle="About page coming soon." />;
}