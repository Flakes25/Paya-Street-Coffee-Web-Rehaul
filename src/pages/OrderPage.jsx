import PageHeader from "../components/ui/PageHeader";
import usePageTitle from "../hooks/usePageTitle";

export default function OrderPage() {
  usePageTitle("Order");

  return <PageHeader eyebrow="Order" title="Order Now" subtitle="Order page coming soon." />;
}