import PageHeader from "../components/ui/PageHeader";
import usePageTitle from "../hooks/usePageTitle";

export default function MerchPage() {
  usePageTitle("Merch");

  return <PageHeader eyebrow="Merch" title="Paya Merch" subtitle="Merch page coming soon." />;
}