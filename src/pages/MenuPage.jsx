import { useMemo, useState } from "react";
import PageHeader from "../components/ui/PageHeader";
import FilterTabs from "../components/ui/FilterTabs";
import SearchBox from "../components/ui/SearchBox";
import EmptyState from "../components/ui/EmptyState";
import CtaBanner from "../components/sections/CtaBanner";
import MenuItemCard from "../components/cards/MenuItemCard";
import usePageTitle from "../hooks/usePageTitle";
import { menuCategories, menuItems } from "../data/menuItems";

export default function MenuPage() {
  usePageTitle("Menu");

  const [activeCategoryId, setActiveCategoryId] = useState("all");
  const [searchText, setSearchText] = useState("");

  const visibleItems = useMemo(() => {
    const normalizedSearch = searchText.trim().toLowerCase();

    return menuItems.filter((item) => {
      const matchesCategory = activeCategoryId === "all" || item.categoryId === activeCategoryId;
      const matchesSearch =
        normalizedSearch === "" ||
        item.name.toLowerCase().includes(normalizedSearch) ||
        item.description.toLowerCase().includes(normalizedSearch);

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
        eyebrow="Menu"
        title="Our Menu"
        subtitle="Affordable coffee, matcha and pastries made fresh at every branch."
      />

      <section className="container py-5">
        <SearchBox
          label="Search the menu"
          placeholder="Search drinks and pastries..."
          value={searchText}
          onChange={setSearchText}
        />

        <FilterTabs
          ariaLabel="Menu categories"
          options={menuCategories}
          activeId={activeCategoryId}
          onChange={setActiveCategoryId}
        />

        <p className="text-center text-body-secondary small" aria-live="polite">
          Showing {visibleItems.length} of {menuItems.length} items
        </p>

        {visibleItems.length > 0 ? (
          <div className="row g-3 g-md-4">
            {visibleItems.map((item) => (
              <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={item.id}>
                <MenuItemCard item={item} />
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            title="No drinks found"
            message="Try a different word or category."
            actionLabel="Clear filters"
            onAction={resetFilters}
          />
        )}

        <p className="text-center text-body-secondary small mt-5 mb-0">
          Prices shown are sample data for this website concept.
        </p>
      </section>

      <CtaBanner
        title="Found your favorite?"
        text="Order for pickup or delivery from your nearest branch."
        primaryLabel="Order now"
        primaryTo="/order"
        secondaryLabel="Find a branch"
        secondaryTo="/branches"
      />
    </>
  );
}