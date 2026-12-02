import { useMemo, useState } from "react";
import PageHeader from "../components/ui/PageHeader";
import FilterTabs from "../components/ui/FilterTabs";
import SearchBox from "../components/ui/SearchBox";
import EmptyState from "../components/ui/EmptyState";
import SectionHeading from "../components/ui/SectionHeading";
import CtaBanner from "../components/sections/CtaBanner";
import MerchCard from "../components/cards/MerchCard";
import usePageTitle from "../hooks/usePageTitle";
import { merchCategories, merchandise } from "../data/merchandise";

const buyingSteps = [
  {
    id: "browse",
    title: "Browse and pick",
    description: "Choose your favorite tee, mug, beans or accessory.",
  },
  {
    id: "message",
    title: "Send us a message",
    description: "Tap \"Ask about this\" and tell us the item, size and branch.",
  },
  {
    id: "collect",
    title: "Collect at a branch",
    description: "We will confirm availability and keep it ready for pickup.",
  },
];

export default function MerchPage() {
  usePageTitle("Merch");

  const [activeCategoryId, setActiveCategoryId] = useState("all");
  const [searchText, setSearchText] = useState("");

  const visibleProducts = useMemo(() => {
    const normalizedSearch = searchText.trim().toLowerCase();

    return merchandise.filter((product) => {
      const matchesCategory = activeCategoryId === "all" || product.categoryId === activeCategoryId;
      const matchesSearch =
        normalizedSearch === "" ||
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.description.toLowerCase().includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategoryId, searchText]);

  const resetFilters = () => {
    setActiveCategoryId("all");
    setSearchText("");
  };

  return (
    <>
      <PageHeader
        eyebrow="Merch"
        title="Paya Merch"
        subtitle="Tees, mugs, beans and everyday extras to bring a little Paya home."
      />

      <section className="container py-5">
        <SearchBox
          label="Search merch"
          placeholder="Search tees, mugs, beans..."
          value={searchText}
          onChange={setSearchText}
        />

        <FilterTabs
          ariaLabel="Merch categories"
          options={merchCategories}
          activeId={activeCategoryId}
          onChange={setActiveCategoryId}
        />

        <p className="text-center text-body-secondary small" aria-live="polite">
          Showing {visibleProducts.length} of {merchandise.length} products
        </p>

        {visibleProducts.length > 0 ? (
          <div className="row g-3 g-md-4">
            {visibleProducts.map((product) => (
              <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={product.id}>
                <MerchCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            title="No products found"
            message="Try a different word or category."
            actionLabel="Clear filters"
            onAction={resetFilters}
          />
        )}

        <p className="text-center text-body-secondary small mt-5 mb-0">
          Products and prices shown are sample data for this website concept.
        </p>
      </section>

      <section className="bg-body-tertiary py-5">
        <div className="container">
          <SectionHeading
            eyebrow="How to buy"
            title="Getting your merch"
            subtitle="Online checkout is planned for later. For now, it is three easy steps."
          />
          <div className="row g-3 g-md-4">
            {buyingSteps.map((step, index) => (
              <div className="col-12 col-md-4" key={step.id}>
                <article className="card h-100 border-0 shadow-sm p-4 text-center">
                  <p className="display-6 fw-bold text-primary mb-1">{index + 1}</p>
                  <h3 className="h5">{step.title}</h3>
                  <p className="text-body-secondary mb-0">{step.description}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Need help with an order?"
        text="Message us and we will help you pick the right size or item."
        primaryLabel="Contact us"
        primaryTo="/contact?topic=merch"
        secondaryLabel="Find a branch"
        secondaryTo="/branches"
      />
    </>
  );
}