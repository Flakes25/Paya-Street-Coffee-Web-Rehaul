import AppButton from "../components/ui/AppButton";
import PageHeader from "../components/ui/PageHeader";
import usePageTitle from "../hooks/usePageTitle";

export default function NotFoundPage() {
  usePageTitle("Page not found");

  return (
    <>
      <PageHeader eyebrow="Error 404" title="Page not found" subtitle="This page does not exist or has moved." />
      <div className="container text-center py-5">
        <AppButton to="/">Back to home</AppButton>
      </div>
    </>
  );
}