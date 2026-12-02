import PageHeader from "../components/ui/PageHeader";
import usePageTitle from "../hooks/usePageTitle";

export default function ContactPage() {
  usePageTitle("Contact");

  return <PageHeader eyebrow="Contact" title="Get in Touch" subtitle="Contact page coming soon." />;
}