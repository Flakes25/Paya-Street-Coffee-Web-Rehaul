import PageHeader from "../components/ui/PageHeader";
import usePageTitle from "../hooks/usePageTitle";

export default function HomePage() {
  usePageTitle("");

  return <PageHeader eyebrow="Pampanga" title="Have a nice day." subtitle="Home page coming in the next step." />;
}